interface Project {
  id: string;
  name: string;
  slug: string;
  type: string;
  content: string;
  docType: string | null;
  createdAt: string;
}

async function getProject(slug: string): Promise<Project | null> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
  const res = await fetch(`${baseUrl}/api/projects/${slug}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let project: Project | null = null;

  try {
    project = await getProject(slug);
  } catch {
    return (
      <main className="min-h-screen bg-gray-50 py-8 px-4 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-700">Something went wrong</p>
          </div>
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-gray-50 py-8 px-4 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-700">Project not found</p>
          </div>
        </div>
      </main>
    );
  }

  const createdDate = new Date(project.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 sm:py-12">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">{project.name}</h1>
          
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1.5 bg-gray-200 text-gray-800 rounded-full text-sm font-medium">
              {project.type === 'idea' ? 'Idea' : project.type === 'brd_prd' ? 'BRD/PRD' : 'Codebase'}
            </span>
            {project.type === "brd_prd" && project.docType && (
              <span className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {project.docType}
              </span>
            )}
            <span className="text-sm text-gray-600">Created: {createdDate}</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Content</h2>
          <pre className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-700 font-mono bg-gray-50 p-4 rounded-lg overflow-auto">
            {project.content}
          </pre>
        </div>
      </div>
    </main>
  );
}