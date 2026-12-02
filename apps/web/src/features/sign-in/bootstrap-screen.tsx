import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { type FormEvent, useState } from "react";

import type { SignInCalls } from "../../commands/sign-in";
import { Button } from "../../ui/button";
import { SearchableSelectField, TextField } from "../../ui/form";
import { PasswordManagerHint } from "../../ui/password-manager-hint";
import { useCredentialForm } from "./use-credential-form";

const NEW = "new";

/** The page of the one-time link that makes its visitor a site admin. */
export function BootstrapScreen({
  calls,
  token,
  guests,
  proxyPerson,
  onBootstrapped,
}: {
  calls: SignInCalls;
  token: string | undefined;
  guests: { id: string; name: string }[];
  /** Set when a sign-in proxy decides who the visitor is; `name` may be unknown. */
  proxyPerson?: { name?: string; givesAdminRights: boolean };
  onBootstrapped: () => void;
}) {
  const [who, setWho] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const asksCredentials = !proxyPerson?.givesAdminRights;
  const person = proxyPerson
    ? {}
    : who === NEW
      ? { name: name.trim(), email: email.trim() }
      : { guestId: who };
  const mutation = useCredentialForm(() =>
    calls.bootstrap({
      token: token ?? "",
      ...person,
      ...(asksCredentials && { username, password }),
    })
  );

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if ((await mutation.submit())?.ok) onBootstrapped();
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 sm:px-0">
      <h1 className="text-2xl font-bold">
        <Trans>Become a site admin</Trans>
      </h1>
      {token ? (
        <form
          onSubmit={(e) => void onSubmit(e)}
          className="flex flex-col gap-2"
        >
          <p className="text-sm text-fg-muted">
            {!proxyPerson ? (
              <Trans>
                This one-time link makes you a site admin. Choose who you are,
                or add yourself, then set a username and password.
              </Trans>
            ) : proxyPerson.givesAdminRights ? (
              proxyPerson.name ? (
                <Trans>
                  The sign-in proxy identifies you as {proxyPerson.name}. This
                  one-time link makes you a site admin; you need no username or
                  password.
                </Trans>
              ) : (
                <Trans>
                  The sign-in proxy identifies you. This one-time link makes you
                  a site admin; you need no username or password.
                </Trans>
              )
            ) : proxyPerson.name ? (
              <Trans>
                The sign-in proxy identifies you as {proxyPerson.name}. This
                one-time link makes you a site admin. Set a username and
                password: you log in with them to use admin.
              </Trans>
            ) : (
              <Trans>
                The sign-in proxy identifies you. This one-time link makes you a
                site admin. Set a username and password: you log in with them to
                use admin.
              </Trans>
            )}
          </p>
          {!proxyPerson && (
            <SearchableSelectField
              label={t`Who are you?`}
              placeholder={t`Choose…`}
              value={who}
              onChange={setWho}
              options={[
                { value: NEW, label: t`Someone new` },
                ...guests.map((g) => ({ value: g.id, label: g.name })),
              ]}
            />
          )}
          {!proxyPerson && who === NEW && (
            <>
              <TextField
                label={t`Name`}
                value={name}
                onChange={setName}
                autoComplete="name"
                error={mutation.fields.name}
              />
              <TextField
                label={t`Email`}
                type="email"
                value={email}
                onChange={setEmail}
                autoComplete="email"
                error={mutation.fields.email}
              />
            </>
          )}
          {asksCredentials && (
            <>
              <PasswordManagerHint username={username} />
              <TextField
                label={t`Username`}
                value={username}
                onChange={setUsername}
                autoComplete="username"
                error={mutation.fields.username}
              />
              <TextField
                label={t`Password (at least 8 characters)`}
                type="password"
                value={password}
                onChange={setPassword}
                autoComplete="new-password"
                error={mutation.fields.password}
              />
            </>
          )}
          {mutation.error &&
            (!asksCredentials || Object.keys(mutation.fields).length === 0) && (
              <p role="alert" className="text-sm text-danger-fg">
                {mutation.error}
              </p>
            )}
          <div>
            <Button
              type="submit"
              disabled={
                mutation.pending ||
                (!proxyPerson && who === "") ||
                (asksCredentials && (username === "" || password === ""))
              }
            >
              <Trans>Become site admin</Trans>
            </Button>
          </div>
        </form>
      ) : (
        <p className="text-fg-muted">
          <Trans>
            This link is invalid. Ask whoever runs the site for a new one.
          </Trans>
        </p>
      )}
    </div>
  );
}
