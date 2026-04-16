import { SINGLE_USER } from "@domainstack/constants";

const SINGLE_USER_SESSION = {
  user: SINGLE_USER,
  session: {
    id: "single-session",
    token: "single-token",
    expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ipAddress: null as string | null,
    userAgent: null as string | null,
    userId: SINGLE_USER.id,
  },
};

export function useSession() {
  return { data: SINGLE_USER_SESSION, isPending: false, error: null };
}

export const getSession = async () => SINGLE_USER_SESSION;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const signIn = async (_opts?: any) => {};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const signUp = async (_opts?: any) => {};
export const signOut = async (_opts?: {
  fetchOptions?: { onSuccess?: () => void };
}) => {
  _opts?.fetchOptions?.onSuccess?.();
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unlinkAccount = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _opts?: any,
): Promise<{ error: null }> => ({ error: null });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const linkSocial = async (_opts?: any) => {};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const deleteUser = async (_opts?: any) => {};
export const checkoutEmbed = async (_opts?: {
  products?: string[];
}): Promise<void> => {};
export const customer = {
  portal: async (): Promise<void> => {},
};
export const authClient = {};
