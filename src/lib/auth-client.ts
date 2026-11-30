import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_AUTH_URL,

  fetchOptions: {
    credentials: "include",
  },

  plugins: [jwtClient()],
});

export type AuthUser = typeof authClient.$Infer.Session.user & {
  role?: "customer" | "owner" | "admin";
};
