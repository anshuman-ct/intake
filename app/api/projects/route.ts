import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { generateUniqueSlug } from "@/lib/slug";
import { createProjectDir, writeDocFile, deleteProjectDir, writeOriginalFile, writeMarkdownFile } from "@/lib/fs";
import { parseFile, isAllowedFileType } from "@/lib/parser";
import { spawn } from "child_process";
import fs from "fs/promises";
import path from "path";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const projectValidationSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name is required")
      .max(255, "Name must be 255 characters or less"),
    type: z.enum(["idea", "brd_prd", "codebase"], {
      message: "Type must be: idea, brd_prd, or codebase",
    }),
    content: z.string().min(1, "Content is required"),
    docType: z
      .enum(["BRD", "PRD"])
      .nullable()
      .optional(),
  })
  .refine(
    (data) => {
      if (data.type === "brd_prd") {
        return data.docType === "BRD" || data.docType === "PRD";
      }
      return true;
    },
    {
      message: "docType is required when type is brd_prd",
      path: ["docType"],
    }
  )
  .refine(
    (data) => {
      if (data.type !== "brd_prd") {
        return data.docType === null || data.docType === undefined;
      }
      return true;
    },
    {
      message: "docType must be null when type is not brd_prd",
      path: ["docType"],
    }
  );

async function rollbackProject(slug: string, projectId: string): Promise<void> {
  await supabase.from("projects").delete().eq("id", projectId);
  await deleteProjectDir(slug);
}

async function parsePdfWithOpenCode(filePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const relativeFilePath = path.relative(process.cwd(), filePath);
    const task = `
Use the 'skill' tool to load the 'pdf' skill.
Then, use the PDF skill to read the file at: ${relativeFilePath}

Extract the content into clean, well-structured Markdown.
Focus on:
- Sections and Headings
- Requirements and Specifications
- Technical details
- Any tables or lists

Return ONLY the markdown content. No conversational filler.
`;

    console.log("[projects] Spawning opencode for PDF parsing...");
    const opencodePath = "/home/anshumanct/.opencode/bin/opencode";
    
    // Ensure we pass the full environment including HOME so opencode can find its config
    const childEnv = { 
      ...process.env, 
      HOME: process.env.HOME || "/home/anshumanct",
      PATH: `${process.env.PATH}:/home/anshumanct/.opencode/bin`,
      PYTHONPATH: process.env.PYTHONPATH || ""
    };

    const opencode = spawn(opencodePath, ["run", "--pure", "--dangerously-skip-permissions", task], {
      cwd: process.cwd(),
      env: childEnv
    });

    // Explicitly end stdin to prevent hanging
    opencode.stdin.end();

    let output = "";
    let errorOutput = "";
    const TIMEOUT_MS = 600000; // 600s (10 mins)

    const timeout = setTimeout(() => {
      console.error("[projects] OpenCode timed out after 600 seconds");
      opencode.kill("SIGKILL");
      reject(new Error("OpenCode timed out after 600 seconds"));
    }, TIMEOUT_MS);

    opencode.stdout.on("data", (data) => {
      const text = data.toString();
      output += text;
      console.log("[projects] opencode stdout chunk length:", text.length);
    });

    opencode.stderr.on("data", (data) => {
      const text = data.toString();
      errorOutput += text;
      console.log("[projects] opencode stderr:", text.slice(0, 100));
    });

    opencode.on("close", async (code) => {
      clearTimeout(timeout);
      console.log("[projects] opencode exited with code:", code);
      console.log("[projects] Total output length:", output.length);
      
      // DEBUG: Write raw output to a file we can inspect
      try {
        const debugPath = path.join(process.cwd(), "temp", `debug_output_${Date.now()}.txt`);
        await fs.mkdir(path.dirname(debugPath), { recursive: true });
        await fs.writeFile(debugPath, `CODE: ${code}\nSTDOUT: ${output}\nSTDERR: ${errorOutput}`);
        console.log("[projects] Debug output written to:", debugPath);
      } catch (e) {
        console.error("[projects] Failed to write debug file:", e);
      }

      if (code === 0) {
        // Clean up the output - opencode run might include some TUI/agent headers
        const cleaned = output
          .replace(/\x1b\[[0-9;]*m/g, "") // Remove ANSI codes
          .replace(/^>.*$/gm, "")         // Remove agent lines starting with >
          .replace(/Thinking\.\.\..*?(\n\n|$)/gs, "") // Remove thinking blocks
          .replace(/\n{3,}/g, "\n\n")
          .trim();
        
        console.log("[projects] Cleaned output length:", cleaned.length);
        resolve(cleaned);
      } else {
        reject(new Error(`OpenCode exited with code ${code}: ${errorOutput}`));
      }
    });

    opencode.on("error", (err) => {
      clearTimeout(timeout);
      console.error("[projects] opencode spawn error:", err);
      reject(err);
    });
  });
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";

    let name: string;
    let type: "idea" | "brd_prd" | "codebase";
    let content: string;
    let docType: "BRD" | "PRD" | null | undefined;
    let file: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      
      name = formData.get("name") as string;
      type = formData.get("type") as "idea" | "brd_prd" | "codebase";
      const contentRaw = formData.get("content") as string | null;
      docType = (formData.get("docType") as "BRD" | "PRD") || null;
      file = formData.get("file") as File | null;

      const hasContent = contentRaw && contentRaw.trim().length > 0;
      const hasFile = file && file.size > 0;

      if (file && !isAllowedFileType(file.name)) {
        return NextResponse.json(
          { error: "Invalid file type. Allowed: .pdf, .docx, .txt" },
          { status: 400 }
        );
      }

      if (!hasContent && !hasFile) {
        return NextResponse.json(
          { error: "Either content or file is required" },
          { status: 400 }
        );
      }

      if (hasContent && hasFile) {
        return NextResponse.json(
          { error: "Cannot provide both content and file" },
          { status: 400 }
        );
      }

      content = hasContent ? contentRaw! : " "; // placeholder for Zod when file provided
    } else {
      const body = await request.json();
      name = body.name;
      type = body.type;
      content = body.content;
      docType = body.docType;
    }

    const validation = projectValidationSchema.safeParse({ name, type, content, docType });

    if (!validation.success) {
      const errors = validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return NextResponse.json(
        { error: "Validation failed", details: errors },
        { status: 400 }
      );
    }

    const { name: validatedName, type: validatedType, content: validatedContent, docType: validatedDocType } = validation.data;

    const slug = await generateUniqueSlug(validatedName, async (s: string) => {
      const { data } = await supabase
        .from("projects")
        .select("id")
        .eq("slug", s)
        .maybeSingle();
      return !!data;
    });

    const { data: project, error: insertError } = await supabase
      .from("projects")
      .insert({
        name: validatedName,
        slug,
        type: validatedType,
        content: validatedContent,
        doc_type: validatedDocType,
      })
      .select()
      .single();

    if (insertError) {
      if (insertError.code === "23505") {
        return NextResponse.json(
          { error: "Project creation failed, please retry" },
          { status: 409 }
        );
      }
      console.error("Supabase insert error:", insertError);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }

    if (file) {
      try {
        await createProjectDir(slug);
        
        const arrayBuffer = await file.arrayBuffer();
        const fileBuffer = Buffer.from(arrayBuffer);
        
        await writeOriginalFile(slug, file.name, fileBuffer);
        
        const ext = path.extname(file.name).toLowerCase();
        
        if (ext === ".pdf") {
          const tempDir = path.join(process.cwd(), "temp");
          await fs.mkdir(tempDir, { recursive: true });
          const tempPdfPath = path.join(tempDir, `temp_${Date.now()}_${file.name}`);
          await fs.writeFile(tempPdfPath, fileBuffer);
          
          try {
            const parsedContent = await parsePdfWithOpenCode(tempPdfPath);
            console.log("[projects] PDF parsed, content length:", parsedContent?.length || 0);
            
            if (parsedContent && parsedContent.length > 50) {
              if (validatedDocType) {
                await writeDocFile(slug, validatedDocType as "BRD" | "PRD", parsedContent);
                console.log("[projects] PDF parsed and saved to", validatedDocType, ".md");
              } else {
                await writeMarkdownFile(slug, file.name, parsedContent);
                console.log("[projects] PDF parsed and saved as markdown using original filename");
              }
            } else {
              console.warn("[projects] PDF parsing returned empty/invalid output, length:", parsedContent?.length);
            }
          } catch (parseError) {
            console.error("[projects] OpenCode PDF parsing failed:", parseError);
          } finally {
            await fs.unlink(tempPdfPath).catch(() => {});
          }
        } else {
          const parsedContent = await parseFile(fileBuffer, file.name);
          await writeMarkdownFile(slug, file.name, parsedContent);
        }
      } catch (fsError) {
        console.error("File processing error:", fsError);
        await rollbackProject(slug, project.id);
        return NextResponse.json(
          { error: "File processing failed, project rolled back" },
          { status: 500 }
        );
      }
    } else if (validatedType === "brd_prd" && validatedDocType) {
      try {
        await createProjectDir(slug);
        await writeDocFile(slug, validatedDocType as "BRD" | "PRD", validatedContent);
      } catch (fsError) {
        console.error("File system error:", fsError);
        await rollbackProject(slug, project.id);
        return NextResponse.json(
          { error: "File write failed, project rolled back" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      {
        id: project.id,
        slug: project.slug,
        name: project.name,
        createdAt: project.created_at,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return NextResponse.json(
        { error: "Validation failed", details: errors },
        { status: 400 }
      );
    }

    console.error("Project creation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}