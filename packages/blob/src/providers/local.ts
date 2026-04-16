import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { createLogger } from "@domainstack/logger";
import type {
  BlobProvider,
  DeleteBlobResult,
  PutBlobOptions,
  PutBlobResult,
} from "../types";

const logger = createLogger({ source: "blob/local" });

const BLOB_DIR = process.env.BLOB_STORAGE_PATH || ".data/blob";

export class LocalBlobProvider implements BlobProvider {
  async put(options: PutBlobOptions): Promise<PutBlobResult> {
    const filePath = join(BLOB_DIR, options.pathname);
    const dir = join(filePath, "..");

    await mkdir(dir, { recursive: true });

    const { writeFile } = await import("node:fs/promises");
    await writeFile(filePath, options.body);

    const url = `/api/blob/${options.pathname}`;
    return { url, pathname: options.pathname };
  }

  async delete(urls: string[]): Promise<DeleteBlobResult[]> {
    const results: DeleteBlobResult[] = [];
    if (!urls.length) return results;

    for (const url of urls) {
      try {
        const pathname = url.replace(/^\/api\/blob\//, "");
        const filePath = join(BLOB_DIR, pathname);
        await rm(filePath);
        results.push({ url, deleted: true });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unexpected error";
        logger.error({ err, url }, "Failed to delete blob");
        results.push({ url, deleted: false, error: message });
      }
    }

    return results;
  }
}

export const localBlobProvider = new LocalBlobProvider();
