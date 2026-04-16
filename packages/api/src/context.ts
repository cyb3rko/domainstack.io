import {
  SINGLE_USER_ID,
  SINGLE_USER_EMAIL,
  SINGLE_USER_NAME,
} from "@domainstack/constants";
import { ipAddress } from "@vercel/functions";

export type Session = {
  user: { id: string; name: string; email: string };
};

export type Context = {
  req: Request | undefined;
  ip: string | null;
  session: Session | null;
};

export type CreateContextOptions = {
  req?: Request;
  headers?: Headers;
};

export async function createContext(
  opts: CreateContextOptions = {},
): Promise<Context> {
  const { req } = opts;
  const ip = req ? (ipAddress(req) ?? null) : null;

  return {
    req,
    ip,
    session: {
      user: {
        id: SINGLE_USER_ID,
        name: SINGLE_USER_NAME,
        email: SINGLE_USER_EMAIL,
      },
    },
  };
}
