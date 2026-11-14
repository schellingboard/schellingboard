import { hardNavigate } from "./hard-navigate";

/** The login page, which returns to the page the person is on; `guestId` names whose login it is. */
export function signInHref(guestId?: string) {
  const back = encodeURIComponent(
    location.pathname + location.search + location.hash
  );
  return `/auth/login?${guestId ? `guest=${guestId}&` : ""}redirect=${back}`;
}

export function goToSignIn(guestId?: string) {
  hardNavigate(signInHref(guestId));
}
