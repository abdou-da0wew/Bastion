import { Metadata } from "next";
import { FilesList } from "./files-list";

export const metadata: Metadata = {
  title: "My Files",
};

interface FilesPageProps {
  searchParams: Promise<{
    search?: string;
    status?: string;
    type?: string;
    sort?: string;
    order?: string;
    page?: string;
  }>;
}

export default async function FilesPage({ searchParams }: FilesPageProps) {
  const params = await searchParams;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">My Files</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage and configure your uploaded files.
        </p>
      </div>

      <FilesList
        initialSearch={params.search || ""}
        initialStatus={params.status || ""}
        initialType={params.type || ""}
        initialSort={params.sort || "createdAt"}
        initialOrder={(params.order as "asc" | "desc") || "desc"}
        initialPage={parseInt(params.page || "1", 10)}
      />
    </div>
  );
}
