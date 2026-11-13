import type { PeopleDeps } from "../ports";
import {
  createGuest,
  deleteGuest,
  ensureGuest,
  listGuests,
  sendTestEmail,
  setSiteAdmin,
  updateGuest,
} from "./admin-guests";
import {
  announceBootstrap,
  bootstrapAdmin,
  checkBootstrapToken,
  issueBootstrapToken,
} from "./bootstrap";
import {
  changePassword,
  checkResetToken,
  getCredentials,
  listLoginSessions,
  requestResetLink,
  resetPassword,
  revokeLoginSession,
  setFirstPassword,
  setUsername,
  unprotect,
} from "./credentials";
import { assignGuestsToEvent, removeGuestsFromEvent } from "./event-guests";
import { importGuests } from "./guest-import";
import { chooseGuest, currentGuest, signIn, signOut } from "./identity";
import { createJoinLink, joinWithLink, mailJoinLinks } from "./join-links";
import {
  createLabel,
  deleteLabel,
  listLabels,
  setGuestLabels,
  updateLabel,
} from "./labels";
import { updateMyLocale } from "./locale";
import { createPasswordLink, mailPasswordLink } from "./password-links";
import {
  confirmMyName,
  getEventPerson,
  getEventPersonActivity,
  getMyProfile,
  getProfile,
  getProfileActivity,
  listAttendees,
  listEventPeople,
  listEventProfiles,
  removeMyAvatar,
  replaceMyAvatar,
  updateMyProfile,
} from "./profiles";
import { logIn, requestLoginCode } from "./sign-in";

export function createPeopleUseCases(deps: PeopleDeps) {
  return {
    chooseGuest: chooseGuest(deps),
    currentGuest: currentGuest(deps),
    signIn: signIn(deps),
    signOut: signOut(deps),
    requestLoginCode: requestLoginCode(deps),
    logIn: logIn(deps),
    requestResetLink: requestResetLink(deps),
    resetPassword: resetPassword(deps),
    checkResetToken: checkResetToken(deps),
    getCredentials: getCredentials(deps),
    changePassword: changePassword(deps),
    setFirstPassword: setFirstPassword(deps),
    unprotect: unprotect(deps),
    setUsername: setUsername(deps),
    listLoginSessions: listLoginSessions(deps),
    revokeLoginSession: revokeLoginSession(deps),
    getProfile: getProfile(deps),
    getMyProfile: getMyProfile(deps),
    getEventPerson: getEventPerson(deps),
    getEventPersonActivity: getEventPersonActivity(deps),
    listEventPeople: listEventPeople(deps),
    getProfileActivity: getProfileActivity(deps),
    listAttendees: listAttendees(deps),
    listEventProfiles: listEventProfiles(deps),
    updateMyLocale: updateMyLocale(deps),
    updateMyProfile: updateMyProfile(deps),
    confirmMyName: confirmMyName(deps),
    replaceMyAvatar: replaceMyAvatar(deps),
    removeMyAvatar: removeMyAvatar(deps),
    listGuests: listGuests(deps),
    createGuest: createGuest(deps),
    ensureGuest: ensureGuest(deps),
    updateGuest: updateGuest(deps),
    deleteGuest: deleteGuest(deps),
    sendTestEmail: sendTestEmail(deps),
    setSiteAdmin: setSiteAdmin(deps),
    issueBootstrapToken: issueBootstrapToken(deps),
    announceBootstrap: announceBootstrap(deps),
    bootstrapAdmin: bootstrapAdmin(deps),
    createPasswordLink: createPasswordLink(deps),
    mailPasswordLink: mailPasswordLink(deps),
    checkBootstrapToken: checkBootstrapToken(deps),
    createJoinLink: createJoinLink(deps),
    mailJoinLinks: mailJoinLinks(deps),
    joinWithLink: joinWithLink(deps),
    assignGuestsToEvent: assignGuestsToEvent(deps),
    removeGuestsFromEvent: removeGuestsFromEvent(deps),
    importGuests: importGuests(deps),
    listLabels: listLabels(deps),
    createLabel: createLabel(deps),
    updateLabel: updateLabel(deps),
    deleteLabel: deleteLabel(deps),
    setGuestLabels: setGuestLabels(deps),
  };
}

export type PeopleUseCases = ReturnType<typeof createPeopleUseCases>;
