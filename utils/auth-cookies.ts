// The guest cookie holds an opaque login-session token (see login_sessions in
// db/schema.ts); the row decides how long it lives.
export const GUEST_COOKIE_NAME = "guest";

// The longest a browser keeps a cookie; the session row expires first.
const GUEST_COOKIE_MAX_AGE_SEC = 400 * 24 * 60 * 60;

export function cookieOptions(maxAge: number) {
  return {
    maxAge,
    httpOnly: true,
    path: "/",
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
  };
}

export function createGuestCookie(sessionToken: string) {
  return {
    name: GUEST_COOKIE_NAME,
    value: sessionToken,
    ...cookieOptions(GUEST_COOKIE_MAX_AGE_SEC),
  };
}

export function createGuestLogoutCookie() {
  return {
    name: GUEST_COOKIE_NAME,
    value: "",
    ...cookieOptions(0),
  };
}
