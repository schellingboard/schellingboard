import type { ApiClient } from "@schellingboard/api-client";
import type {
  bootstrapBodySchema,
  bootstrapCheckBodySchema,
  changePasswordBodySchema,
  firstPasswordBodySchema,
  joinBodySchema,
  loginBodySchema,
  loginCodeBodySchema,
  resetBodySchema,
  resetCheckBodySchema,
  siteLoginBodySchema,
  unprotectBodySchema,
  usernameBodySchema,
} from "@schellingboard/contracts/auth";

import { fetchEmailEnabled } from "../queries/email-enabled";

export type SiteLoginBody = (typeof siteLoginBodySchema)["_input"];
export type LoginBody = (typeof loginBodySchema)["_input"];
export type TargetBody = (typeof loginCodeBodySchema)["_input"];
export type ResetBody = (typeof resetBodySchema)["_input"];
export type ResetCheckBody = (typeof resetCheckBodySchema)["_input"];
export type BootstrapCheckBody = (typeof bootstrapCheckBodySchema)["_input"];
export type BootstrapBody = (typeof bootstrapBodySchema)["_input"];
export type JoinBody = (typeof joinBodySchema)["_input"];
export type ChangePasswordBody = (typeof changePasswordBodySchema)["_input"];
export type FirstPasswordBody = (typeof firstPasswordBodySchema)["_input"];
export type UnprotectBody = (typeof unprotectBodySchema)["_input"];
export type UsernameBody = (typeof usernameBodySchema)["_input"];

/**
 * The sign-in screens wait for every answer, so none of these is a command.
 * The routes that set a cookie or mail a token take no idempotency key.
 */
export function signInCalls(api: ApiClient) {
  const keyed = (key: string) => ({ "Idempotency-Key": key });
  return {
    emailEnabled: () => fetchEmailEnabled(api),
    enterSite: (body: SiteLoginBody) => api.POST("/api/v1/auth/site", { body }),
    bootstrap: (body: BootstrapBody) =>
      api.POST("/api/v1/auth/bootstrap", { body }),
    checkBootstrap: (body: BootstrapCheckBody) =>
      api.POST("/api/v1/auth/bootstrap-check", { body }),
    checkReset: (body: ResetCheckBody) =>
      api.POST("/api/v1/auth/reset-check", { body }),
    join: (body: JoinBody) => api.POST("/api/v1/auth/join", { body }),
    logIn: (body: LoginBody) => api.POST("/api/v1/auth/login", { body }),
    requestLoginCode: (body: TargetBody) =>
      api.POST("/api/v1/auth/login-code", { body }),
    requestResetLink: (body: TargetBody) =>
      api.POST("/api/v1/auth/reset-link", { body }),
    resetPassword: (body: ResetBody) =>
      api.POST("/api/v1/auth/reset", { body }),
    changePassword: (body: ChangePasswordBody, key: string) =>
      api.PUT("/api/v1/me/credentials/password", {
        body,
        headers: keyed(key),
      }),
    setPassword: (body: FirstPasswordBody, key: string) =>
      api.POST("/api/v1/me/credentials/password", {
        body,
        headers: keyed(key),
      }),
    unprotect: (body: UnprotectBody) =>
      api.POST("/api/v1/me/credentials/unprotect", { body }),
    setUsername: (body: UsernameBody, key: string) =>
      api.PUT("/api/v1/me/credentials/username", {
        body,
        headers: keyed(key),
      }),
    revokeLoginSession: (id: string, key: string) =>
      api.DELETE("/api/v1/me/login-sessions/{id}", {
        params: { path: { id } },
        headers: keyed(key),
      }),
  };
}

export type SignInCalls = ReturnType<typeof signInCalls>;
