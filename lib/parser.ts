import path from "path";
import mammoth from "mammoth";

const ALLOWED_EXTENSIONS = [".pdf", ".docx", ".txt"];

export function getFileExtension(filename: string): string {
  return path.extname(filename).toLowerCase();
}

export function isAllowedFileType(filename: string): boolean {
  const ext = getFileExtension(filename);
  return ALLOWED_EXTENSIONS.includes(ext);
}

export async function parseFile(file: Buffer | Uint8Array, filename: string): Promise<string> {
  const ext = getFileExtension(filename);

  switch (ext) {
    case ".txt":
      return parseTxt(file);
    case ".pdf":
      return await parsePdf(file);
    case ".docx":
      return await parseDocx(file);
    default:
      throw new Error(`Unsupported file type: ${ext}`);
  }
}

async function parseTxt(file: Buffer | Uint8Array): Promise<string> {
  const content = Buffer.isBuffer(file) ? file.toString("utf-8") : Buffer.from(file).toString("utf-8");
  return content;
}

async function parsePdf(file: Buffer | Uint8Array): Promise<string> {
  try {
    const buffer = Buffer.isBuffer(file) ? file : Buffer.from(file);
    const content = buffer.toString("binary");
    
    const textParts: string[] = [];
    
    const streamMatch = content.match(/stream\s*[\r\n]?([\s\S]*?)endstream/gi);
    if (streamMatch) {
      for (const stream of streamMatch) {
        const cleanStream = stream.replace(/^stream\s*[\r\n]?/, "").replace(/[\r\n]?endstream$/i, "");
        
        const textObjects = cleanStream.match(/BT[\s\S]*?ET/gi);
        if (textObjects) {
          for (const textObj of textObjects) {
            const textLines = textObj.match(/\((?:[^\\(]|\\.)*\)/g);
            if (textLines) {
              for (const line of textLines) {
                const decoded = decodePdfString(line);
                if (decoded.trim()) {
                  textParts.push(decoded);
                }
              }
            }
          }
        }
      }
    }
    
    const result = textParts.join("\n").trim();
    return result || "";
  } catch (error) {
    console.error("PDF parsing failed (fallback to empty):", error instanceof Error ? error.message : String(error));
    return "";
  }
}

function decodePdfString(str: string): string {
  let result = str.replace(/^\(|\)$/g, "");
  result = result.replace(/\\(\d{3})/g, (_, octal) => String.fromCharCode(parseInt(octal, 8)));
  result = result.replace(/\\n/g, "\n");
  result = result.replace(/\\r/g, "\r");
  result = result.replace(/\\t/g, "\t");
  result = result.replace(/\\f/g, "\f");
  result = result.replace(/\\\(/g, "(");
  result = result.replace(/\\\)/g, ")");
  result = result.replace(/\\\\/g, "\\");
  return result;
}

async function parseDocx(file: Buffer | Uint8Array): Promise<string> {
  const buffer = Buffer.isBuffer(file) ? file : Buffer.from(file);
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}