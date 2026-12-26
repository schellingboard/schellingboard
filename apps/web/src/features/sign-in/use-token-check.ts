import { useEffect, useState } from "react";

export type TokenCheck<T> =
  | { status: "loading" }
  | { status: "invalid" }
  | { status: "error" }
  | { status: "ready"; value: T };

/** Asks the server about a link's token; `check` must be stable, `null` skips the call. */
export function useTokenCheck<T>(
  check: (() => Promise<{ data?: T; response: { status: number } }>) | null
): TokenCheck<T> {
  const [answer, setAnswer] = useState<{
    check: unknown;
    result: TokenCheck<T>;
  }>();

  useEffect(() => {
    if (!check) return;
    let current = true;
    const settle = (result: TokenCheck<T>) => {
      if (current) setAnswer({ check, result });
    };
    check()
      .then(({ data, response }) =>
        settle(
          data
            ? { status: "ready", value: data }
            : { status: response.status === 403 ? "invalid" : "error" }
        )
      )
      .catch(() => settle({ status: "error" }));
    return () => {
      current = false;
    };
  }, [check]);

  if (!check) return { status: "invalid" };
  return answer?.check === check ? answer.result : { status: "loading" };
}
