import { readFile, realpath, stat } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse, type NextRequest } from "next/server";

const BLOB_DIR = process.env.BLOB_STORAGE_PATH || ".data/blob";

const CONTENT_TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  svg: "image/svg+xml",
  ico: "image/x-icon",
  avif: "image/avif",
  gif: "image/gif",
};

function getContentType(filePath: string): string {
  const ext = filePath.split(".").pop()?.toLowerCase() ?? "";
  return CONTENT_TYPES[ext] ?? "application/octet-stream";
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await params;
  const filePath = join(process.cwd(), BLOB_DIR, ...segments);

  const resolved = await realpath(filePath).catch(() => null);
  if (!resolved) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const resolvedDir = await realpath(join(process.cwd(), BLOB_DIR)).catch(
    () => null,
  );
  if (!resolvedDir || !resolved.startsWith(resolvedDir)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  try {
    const data = await readFile(resolved);
    return new NextResponse(data, {
      headers: {
        "Content-Type": getContentType(resolved),
        "Content-Length": String(data.length),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not Found", { status: 404 });
  }
}
