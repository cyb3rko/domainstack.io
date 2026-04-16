export const SINGLE_USER_ID = "single-user";
export const SINGLE_USER_NAME = "Admin";
export const SINGLE_USER_EMAIL = "admin@localhost";

export const SINGLE_USER = {
  id: SINGLE_USER_ID,
  name: SINGLE_USER_NAME,
  email: SINGLE_USER_EMAIL,
  emailVerified: true,
  image: null as string | null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
