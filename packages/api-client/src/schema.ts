// Generated from packages/contracts/openapi.json by `make openapi`. Do not edit.

export interface paths {
  "/api/v1/health": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The server is up, and which build it runs */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @enum {string} */
              status: "ok";
              /** @description The release or commit this server runs */
              version: string;
              /** @description Differs between builds; a client that sees it change is stale */
              buildId: string;
              /** @description Whether the development tools (the time-travel toolbar) are on */
              devTools: boolean;
            };
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/sessions/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The session */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Session"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Replaces a session the acting guest hosts. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            dayId: string;
            title: string;
            /** @default  */
            description?: string;
            /** @default false */
            closed?: boolean;
            hostIds: string[];
            /**
             * Format: date-time
             * @description Start of the slot picked; the session starts after the event's break
             */
            startTime: string;
            durationMinutes: number;
            /** @description Attendee maximum, 0 for none; absent takes the room's */
            capacity?: number;
            proposalId?: string;
            locationIds: string[];
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated session */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Session"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Session"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Deletes a session the acting guest hosts. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/sessions": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description An event's sessions, in id order. */
    get: {
      parameters: {
        query: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
          eventId: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The event's sessions, scheduled or not */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["Session"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Books a session as the acting guest, during scheduling. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            dayId: string;
            title: string;
            /** @default  */
            description?: string;
            /** @default false */
            closed?: boolean;
            hostIds: string[];
            /**
             * Format: date-time
             * @description Start of the slot picked; the session starts after the event's break
             */
            startTime: string;
            durationMinutes: number;
            /** @description Attendee maximum, 0 for none; absent takes the room's */
            capacity?: number;
            proposalId?: string;
            locationId: string;
          };
        };
      };
      responses: {
        /** @description The booked session */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Session"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/sessions/{id}/hosts": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Makes the acting guest the only host of a session nobody hosts; refused with `session.versionConflict` once it has a host. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The session, now hosted */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Session"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Session"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/sessions": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            title: string;
            /** @default  */
            description?: string;
            /** Format: date-time */
            startTime: string | null;
            /** Format: date-time */
            endTime: string | null;
            /** @default 0 */
            capacity?: number;
            /** @default false */
            adminManaged?: boolean;
            /** @default false */
            blocker?: boolean;
            /** @default false */
            closed?: boolean;
            /** @default [] */
            hostIds?: string[];
            /** @default [] */
            locationIds?: string[];
            /**
             * @description Makes hosts who are not members members of the event; without it they are refused with `host.notMember`.
             * @default false
             */
            addToEvent?: boolean;
            eventId: string;
            proposalId?: string;
          };
        };
      };
      responses: {
        /** @description The created session */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Session"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/sessions/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            title: string;
            description: string;
            /** Format: date-time */
            startTime: string | null;
            /** Format: date-time */
            endTime: string | null;
            capacity: number;
            adminManaged: boolean;
            blocker: boolean;
            closed: boolean;
            hostIds: string[];
            locationIds: string[];
            /**
             * @description Makes hosts who are not members members of the event; without it they are refused with `host.notMember`.
             * @default false
             */
            addToEvent?: boolean;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated session */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Session"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Session"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/sessions/{id}/rsvps": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Who RSVPed to the session */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              rsvps: components["schemas"]["Rsvp"][];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/sessions/{id}/rsvps/{guestId}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description RSVPs the named guest during scheduling; a protected guest needs its verified cookie. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description RSVPed */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Withdraws the named guest's RSVP during scheduling. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Withdrawn */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/sessions/{id}/rsvps/{guestId}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description RSVPs the guest in any phase, keeping a hard capacity limit, and adds them to the event. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The guest had already RSVPed */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Rsvp"];
          };
        };
        /** @description RSVPed */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Rsvp"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Removed */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/sessions/{id}/marks/{guestId}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Bookmarks the session for the named guest, or hides it. Replaces an earlier mark. Private to the guest, in any phase. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @enum {string} */
            kind: "bookmark" | "hidden";
          };
        };
      };
      responses: {
        /** @description Marked */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Removes the named guest's mark from the session, if any. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Cleared */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/proposals/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The proposal */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Proposal"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Replaces a proposal the acting guest hosts, or one nobody hosts. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            title: string;
            description?: string;
            /** @default [] */
            hostIds?: string[];
            durationMinutes?: number;
            /** @default false */
            cohostWanted?: boolean;
            cohostWantedNote?: string;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated proposal */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Proposal"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Proposal"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Deletes a proposal the acting guest hosts, or one nobody hosts. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/proposals": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description An event's proposals, oldest first. */
    get: {
      parameters: {
        query: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
          eventId: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The event's proposals */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["Proposal"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Proposes a session as the acting guest, until scheduling starts. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            eventId: string;
            title: string;
            description?: string;
            /** @default [] */
            hostIds?: string[];
            durationMinutes?: number;
            /** @default false */
            cohostWanted?: boolean;
            cohostWantedNote?: string;
          };
        };
      };
      responses: {
        /** @description The new proposal */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Proposal"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/proposals/{id}/hosts": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Adds the acting guest as a host of a proposal that wants one; its hosts are notified. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Joined */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/proposals": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Creates a proposal in any phase. Hosts who are not members of the event are refused with `host.notMember` unless `addToEvent` is set. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            title: string;
            /** @default  */
            description?: string;
            /** @default null */
            durationMinutes?: number | null;
            /** @default [] */
            hostIds?: string[];
            /**
             * @description Makes hosts who are not members members of the event; without it they are refused with `host.notMember`.
             * @default false
             */
            addToEvent?: boolean;
            eventId: string;
          };
        };
      };
      responses: {
        /** @description The new proposal */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Proposal"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/proposals/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            title: string;
            /** @default  */
            description?: string;
            /** @default null */
            durationMinutes?: number | null;
            /** @default [] */
            hostIds?: string[];
            /**
             * @description Makes hosts who are not members members of the event; without it they are refused with `host.notMember`.
             * @default false
             */
            addToEvent?: boolean;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated proposal */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Proposal"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Proposal"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/guests/{id}/votes": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description A protected guest's votes need that guest's verified cookie. */
    get: {
      parameters: {
        query: {
          eventId: string;
        };
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The guest's votes in the event */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              votes: components["schemas"]["Vote"][];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/proposals/{id}/votes/{guestId}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Casts or replaces the named guest's vote during voting; a protected guest needs its verified cookie. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @enum {string} */
            choice: "interested" | "maybe" | "skip";
          };
        };
      };
      responses: {
        /** @description Voted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Withdraws the named guest's vote during voting. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Withdrawn */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/proposals/{id}/comments": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The proposal's comments and replies, oldest first; `parentId` places a reply in its thread. */
    get: {
      parameters: {
        query?: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
        };
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The proposal's comments */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["Comment"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Comments on a proposal as the acting guest; its hosts or owner and earlier commenters are notified. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The comment this replies to, on the same subject */
            parentId?: string;
            body: string;
          };
        };
      };
      responses: {
        /** @description The new comment */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Comment"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/sessions/{id}/comments": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The session's comments and replies, oldest first; `parentId` places a reply in its thread. */
    get: {
      parameters: {
        query?: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
        };
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The session's comments */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["Comment"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Comments on a session as the acting guest; its hosts or owner and earlier commenters are notified. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The comment this replies to, on the same subject */
            parentId?: string;
            body: string;
          };
        };
      };
      responses: {
        /** @description The new comment */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Comment"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/{slug}/people/{id}/comments": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The member's profile in the event's comments and replies, oldest first; `parentId` places a reply in its thread. */
    get: {
      parameters: {
        query?: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
        };
        header?: never;
        path: {
          slug: string;
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The member's profile in the event's comments */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["Comment"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Comments on a member's profile in the event as the acting guest; its hosts or owner and earlier commenters are notified. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          slug: string;
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The comment this replies to, on the same subject */
            parentId?: string;
            body: string;
          };
        };
      };
      responses: {
        /** @description The new comment */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Comment"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/comments": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Every comment and reply the acting guest wrote that is still there, newest first, with where it was written. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The caller's comments */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["MyComment"][];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/comments/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Replaces the body of the acting guest's own comment. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            body: string;
          };
        };
      };
      responses: {
        /** @description The edited comment */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Comment"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Deletes a comment as its author, the owner of what it is on (a profile's person, a session's or proposal's hosts) or an admin; one with replies stays as a placeholder. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/comments/{id}/like": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Likes a comment as the acting guest. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Liked */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Takes back the acting guest's like. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description No longer liked */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/meetings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The acting guest's own 1-on-1s at an event, and the slots they declared themselves free. */
    get: {
      parameters: {
        query: {
          eventId: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The caller's 1-on-1s and availability */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The caller's own, by slot */
              meetings: components["schemas"]["Meeting"][];
              /** @description The slot starts the caller declared themselves free */
              availability: string[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Asks another attendee for a 1-on-1 as the acting guest; the recipient is notified. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            eventId: string;
            recipientId: string;
            slotStart: string;
            /** @default 1 */
            slotCount?: number;
            meetingPoint: string;
            message?: string;
          };
        };
      };
      responses: {
        /** @description The pending request */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              id: string;
              eventId: string;
              requesterId: string;
              recipientId: string;
              /** Format: date-time */
              slotStart: string;
              /** Format: date-time */
              slotEnd: string;
              meetingPoint: string;
              message: string;
              cancelNote: string;
              /** @enum {string} */
              status: "pending" | "accepted" | "declined" | "canceled";
              /** Format: date-time */
              createdAt: string;
              /** Format: date-time */
              respondedAt: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/meeting-candidates": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Who the acting guest could ask for a 1-on-1 starting at a slot, for slotCount consecutive slots. */
    get: {
      parameters: {
        query: {
          eventId: string;
          slotStart: string;
          slotCount?: number;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The slot and who is free in it */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              eventName: string;
              /** @description English; clients may build their own from slotStart */
              dayLabel: string;
              slotStart: string;
              timezone: string;
              slotLabel: string;
              slotCount: number;
              lengths: {
                slotCount: number;
                minutes: number;
              }[];
              meetingPoints: {
                id: string;
                name: string;
                description: string;
              }[];
              yourClashes: {
                guestName: string;
                /** @enum {string} */
                kind: "hosting" | "attending" | "meeting" | "busy";
                title: string | null;
                isViewer: boolean;
              }[];
              candidates: {
                id: string;
                name: string;
                pronouns: string | null;
                basedIn: string | null;
                avatarUrl: string | null;
                isHost: boolean;
                /** @description They have something then; what it is stays theirs */
                busy: boolean;
              }[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/meeting-availability": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description One form per event the acting guest attends that offers 1-on-1s: its slots and the ones they declared. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The caller's availability forms */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              forms: {
                eventId: string;
                eventName: string;
                timezone: string;
                days: {
                  id: string;
                  /** @description English; clients may build their own from start and end */
                  label: string;
                  start: string;
                  end: string;
                  slots: {
                    start: string;
                    label: string;
                  }[];
                }[];
                declared: string[];
              }[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Replaces the slots the acting guest declares themselves free for 1-on-1s at an event. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            eventId: string;
            slotStarts: string[];
          };
        };
      };
      responses: {
        /** @description Saved */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/host-clashes": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Where the named guests are already hosting or busy in an interval, for a session about to be booked. Only the hosting is named; other commitments are busy. */
    get: {
      parameters: {
        query: {
          eventId: string;
          /** @description Comma-separated, at most 20 */
          guestIds: string;
          start: string;
          end: string;
          /** @description The session being edited, which cannot clash with itself */
          excludeSessionId?: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The overlapping commitments, if any */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              clashes: {
                guestId: string;
                guestName: string;
                /** @enum {string} */
                kind: "hosting" | "attending" | "meeting" | "busy";
                title: string | null;
                /** Format: date-time */
                start: string;
                /** Format: date-time */
                end: string;
              }[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/guests/{id}/meeting-options": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description When the acting guest could ask this guest for a 1-on-1, per shared event; empty for yourself or without a chosen name. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The bookable slots, by event and length */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["MeetingOptions"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/guests/{id}/open-up-requests": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Asks a guest who has declared no free slots to open up to 1-on-1s at an event; they are notified. Once per person and event, and not counted against the open-request cap. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            eventId: string;
          };
        };
      };
      responses: {
        /** @description Asked */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/meetings/{id}/accept": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description The person asked accepts a pending request; the requester is notified. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The answered 1-on-1 */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              id: string;
              eventId: string;
              requesterId: string;
              recipientId: string;
              /** Format: date-time */
              slotStart: string;
              /** Format: date-time */
              slotEnd: string;
              meetingPoint: string;
              message: string;
              cancelNote: string;
              /** @enum {string} */
              status: "pending" | "accepted" | "declined" | "canceled";
              /** Format: date-time */
              createdAt: string;
              /** Format: date-time */
              respondedAt: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/meetings/{id}/decline": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description The person asked declines a pending request; the requester is notified. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The answered 1-on-1 */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              id: string;
              eventId: string;
              requesterId: string;
              recipientId: string;
              /** Format: date-time */
              slotStart: string;
              /** Format: date-time */
              slotEnd: string;
              meetingPoint: string;
              message: string;
              cancelNote: string;
              /** @enum {string} */
              status: "pending" | "accepted" | "declined" | "canceled";
              /** Format: date-time */
              createdAt: string;
              /** Format: date-time */
              respondedAt: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/meetings/{id}/cancel": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Calls a 1-on-1 off: the requester at any time before its slot, the recipient once agreed. The other party is notified. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            note?: string;
          };
        };
      };
      responses: {
        /** @description The canceled 1-on-1 */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              id: string;
              eventId: string;
              requesterId: string;
              recipientId: string;
              /** Format: date-time */
              slotStart: string;
              /** Format: date-time */
              slotEnd: string;
              meetingPoint: string;
              message: string;
              cancelNote: string;
              /** @enum {string} */
              status: "pending" | "accepted" | "declined" | "canceled";
              /** Format: date-time */
              createdAt: string;
              /** Format: date-time */
              respondedAt: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/meetings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Switches 1-on-1s on or off for an event, with its request cap. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            meetingsEnabled: boolean;
            /** @description Required, at least 1, when meetingsEnabled is true */
            maxOpenMeetingRequests?: number;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated event */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminEvent"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["AdminEvent"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/meeting-points": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The event's suggested meeting points, in order. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The meeting points */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              meetingPoints: {
                id: string;
                eventId: string;
                name: string;
                description: string;
                sortIndex: number;
                version: number;
              }[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Adds a suggested place to meet, after the event's others. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            description?: string;
          };
        };
      };
      responses: {
        /** @description The new meeting point */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              id: string;
              eventId: string;
              name: string;
              description: string;
              sortIndex: number;
              version: number;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{eventId}/meeting-points/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          eventId: string;
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            description?: string;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The renamed meeting point */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              id: string;
              eventId: string;
              name: string;
              description: string;
              sortIndex: number;
              version: number;
            };
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: {
                id: string;
                eventId: string;
                name: string;
                description: string;
                sortIndex: number;
                version: number;
              };
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          eventId: string;
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/sessions/{id}/attendee-count": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description How many came, for a host once the session has finished. Anyone else, and an unknown session, get the same 403 attendeeCount.notHost. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The recorded count, or null */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              count: number | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Records how many came, as a host once the session has finished. The range is checked only after who is asking (400 attendeeCount.invalid). */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description A whole number between 0 and 1000, or null to clear it */
            count: number | null;
          };
        };
      };
      responses: {
        /** @description The stored count */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              count: number | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/identity": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The guest this browser acts as, or null; a protected name counts only once logged in. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The current guest */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The guest the browser now acts as, or null when signed out */
              guestId: string | null;
              /** @description The guest's chosen language; null follows the browser */
              locale: string | null;
              /** @description Present when a sign-in proxy decides who the browser acts as: no name picker, no switching */
              fixedBy?: {
                /** @description Where Sign out leads; empty hides it */
                logoutUrl: string;
                /** @description Whether the person administers */
                siteAdmin: boolean;
                /** @description Whether the proxy gives a site admin their rights; else they log in with a password or an emailed code */
                givesAdminRights: boolean;
              };
              /** @description True when the person is a site admin but this session gives no admin rights: only a password or an emailed code does */
              adminNeedsSignIn?: boolean;
              /** @description The name a proxy sign-in gave the person, present until they confirm it */
              nameToConfirm?: string;
              /** @description True when a sign-in proxy sent an email that this site has no person for */
              proxyUnknownEmail?: boolean;
              /** @description True when the browser holds a protected name it has not logged in to */
              awaitingLogin?: boolean;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Makes this browser act as an open guest name (sets the guest cookie). A protected name answers 403 `guest.protected`: send the user to the login page. */
    put: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The guest to act as */
            guestId: string;
          };
        };
      };
      responses: {
        /** @description The guest the browser now acts as */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The guest the browser now acts as, or null when signed out */
              guestId: string | null;
              /** @description The guest's chosen language; null follows the browser */
              locale: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/profile": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The acting guest's own public profile, for the edit form. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The public profile */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["PublicProfile"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Replaces the acting guest's public profile; the photo is kept (see /me/avatar). */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            /** @default null */
            aboutMe?: string | null;
            /** @default null */
            pronouns?: string | null;
            /** @default null */
            basedIn?: string | null;
            /** @default null */
            prompts?:
              | {
                  prompt: string;
                  answer: string;
                }[]
              | null;
            /** @default null */
            languages?: string[] | null;
            /** @default null */
            contacts?:
              | {
                  /** @enum {string} */
                  type:
                    | "email"
                    | "phone"
                    | "whatsapp"
                    | "signal"
                    | "telegram"
                    | "discord"
                    | "website"
                    | "other";
                  label?: string;
                  value: string;
                }[]
              | null;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The saved profile */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["PublicProfile"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["PublicProfile"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/locale": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Sets the language the acting guest reads the app in. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * @description A language of the app; null follows the browser
             * @enum {string|null}
             */
            locale: "en" | "de" | "es-ES" | "pt-PT" | null;
          };
        };
      };
      responses: {
        /** @description Saved */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/guests": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The public profiles of an event's guests, in id order; for the event's guests and admins. */
    get: {
      parameters: {
        query: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
          /** @description The event whose guests to list */
          eventId: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The event's guests */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["PublicProfile"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/attendees": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Every guest of the site with the public profile, in id order: the people directory. */
    get: {
      parameters: {
        query?: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The directory */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["Attendee"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/{slug}/people": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The people directory of an event: its members with their public profile, in name order. For insiders of the event. Hosting and availability count only at events the viewer can read. */
    get: {
      parameters: {
        query?: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
        };
        header?: never;
        path: {
          slug: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The event's people */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["Attendee"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/{slug}/people/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The public profile of a member of the event. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          slug: string;
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The public profile */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["PublicProfile"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/{slug}/people/{id}/activity": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description What a member hosts and has proposed, at the events the viewer can read. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          slug: string;
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The member's sessions and proposals */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["ProfileActivity"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/guests/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description A guest's public profile. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The public profile */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["PublicProfile"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/guests/{id}/activity": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description What a guest hosts and has proposed, at every event: the profile's Hosting and Proposals. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The guest's sessions and proposals */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["ProfileActivity"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/name": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Sets the acting guest's name and marks it as confirmed: the answer to the first-visit dialog after a proxy sign-in made the person. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
          };
        };
      };
      responses: {
        /** @description The profile with the confirmed name */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["PublicProfile"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/avatar": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Replaces the acting guest's photo, cropped to a square. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "multipart/form-data": {
            /**
             * Format: binary
             * @description JPEG, PNG or WebP, at most 15 MiB, any size; stored cropped to a square
             */
            avatar: string;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: string;
          };
        };
      };
      responses: {
        /** @description The profile with its new photo */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["PublicProfile"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["PublicProfile"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Removes the acting guest's photo. */
    delete: {
      parameters: {
        query: {
          /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
          expectedVersion: string;
        };
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The profile without a photo */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["PublicProfile"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["PublicProfile"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/login-code": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Emails the guest, named by `guestId` or by `identifier` (email or username; exactly one), a single-use login code and link. An identifier nobody holds answers 204 too. `auth.codeRecentlySent` (409) while a code sent within the last minute is still valid; `auth.codeSpent` (409) when it has no guesses left; `auth.tooManyEmails` (429); `auth.mailUnavailable` (503) when the server cannot send email; `auth.mailFailed` (503) when sending failed. Behind a sign-in proxy, only a site admin asking for themself; `identity.fixed` (403) otherwise. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The guest to email a code */
            guestId?: string;
            /** @description The guest's email or username, instead of `guestId` */
            identifier?: string;
          };
        };
      };
      responses: {
        /** @description The code was emailed */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/reset-link": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Emails the guest, named by `guestId` or by `identifier` (exactly one; an unknown identifier answers 204 too), a single-use link to set a password; it both protects a name and recovers a forgotten password, and changes nothing until used. `auth.linkRecentlySent` (409) while a link sent within the last minute is still valid; `auth.tooManyEmails` (429); `auth.mailUnavailable` (503); `auth.mailFailed` (503). */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The guest to email a link */
            guestId?: string;
            /** @description The guest's email or username, instead of `guestId` */
            identifier?: string;
          };
        };
      };
      responses: {
        /** @description The link was emailed */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/reset": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Sets the password a password link allows (emailed by the guest's request, or handed out by an admin) and protects the name; signs no one in. Other browsers' sessions of the guest end (all of them when the guest had a password). `auth.credentialWrong` (403) for a wrong, expired or used token; `password.invalid` (400). */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            guestId: string;
            /** @description The token in the emailed link */
            token: string;
            newPassword: string;
          };
        };
      };
      responses: {
        /** @description The password is set */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/reset-check": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Names the guest an emailed reset link is for, so the page can say whose password it sets. Answers only a holder of a live token: `auth.credentialWrong` (403) for a wrong, expired or used one. Changes nothing. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            guestId: string;
            /** @description The token in the emailed link */
            token: string;
          };
        };
      };
      responses: {
        /** @description The guest's name */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The name the link sets a password for */
              name: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/bootstrap-check": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Lists the guests a bootstrap link may make a site admin, for its picker. Answers only a holder of a live link: `bootstrap.tokenWrong` (403) for a wrong, expired or used one. Changes nothing. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The token in the bootstrap link */
            token: string;
          };
        };
      };
      responses: {
        /** @description The guests to choose from */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description Everyone the link may make a site admin */
              guests: {
                id: string;
                name: string;
              }[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/login": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Logs in as a guest, named by `guestId` or by `identifier` (email or username; exactly one), with the password or an emailed login code, and sets the guest cookie. `auth.credentialWrong` (403) for a wrong or expired password or code; `auth.tooManyAttempts` (429) while the password is locked, when a code still works. Behind a sign-in proxy, only a site admin logging in as themself; `identity.fixed` (403) otherwise. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The guest to log in as */
            guestId?: string;
            /** @description The guest's email or username, instead of `guestId` */
            identifier?: string;
            /** @description The guest's password or a login code they were emailed */
            credential: string;
          };
        };
      };
      responses: {
        /** @description The guest the browser now acts as */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The guest the browser now acts as, or null when signed out */
              guestId: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/bootstrap": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Spends a bootstrap link: the guest named by `guestId`, or a new one made from `name` and `email`, becomes a site admin with the given username and password, and the browser is signed in as them. A person the sign-in proxy identifies becomes the site admin themselves, whatever person the body names; where the proxy gives site admins their rights, they need no username or password, and get no cookie. `bootstrap.tokenWrong` (403) for a wrong, expired or used link; `guest.emailTaken` and `username.taken` (409). */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The token in the bootstrap link */
            token: string;
            /** @description An existing guest to make the site admin */
            guestId?: string;
            name?: string;
            email?: string;
            username?: string;
            password?: string;
          };
        };
      };
      responses: {
        /** @description The site admin the browser now acts as */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The guest the browser now acts as, or null when signed out */
              guestId: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/join": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Exchanges a personal join link. While its guest has no password and is no site admin, signs the browser in as them (verified), joins the event and sets the guest cookie. Otherwise it joins only a browser already signed in as that guest; otherwise `joined` is false and nothing changes, so the client asks for a sign-in and sends the token again. `join.tokenWrong` (403) for an unknown or replaced link. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The token in the join link */
            token: string;
          };
        };
      };
      responses: {
        /** @description The guest and event the link names */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The guest the link belongs to */
              guestId: string;
              /** @description Their name; only a valid link gets it */
              guestName: string;
              /** @description The event the link opens */
              eventSlug: string;
              /** @description False when the guest has a password or is a site admin: sign in as them, then send the token again. Nothing changed. */
              joined: boolean;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/sign-out": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Ends this browser's login session and clears the guest cookie; harmless when signed out. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Signed out */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/site": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Enters the site with the shared site password and sets the site cookie. Open to visitors who have not entered yet. `site.passwordWrong` (403); `auth.tooManyAttempts` (429) after repeated failures from one address. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The site password */
            password: string;
          };
        };
      };
      responses: {
        /** @description The site cookie is set */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Leaves the site: clears the site cookie and ends this browser's login session; harmless when signed out. `POST /auth/site` enters it. */
    delete: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Signed out of the site */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/credentials": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Whether the name this browser acts as is protected, and its username. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The sign-in settings */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The name this browser acts as */
              name: string;
              /** @description Whether switching to the name asks for a login */
              authProtected: boolean;
              username: string | null;
              /** @description False for a guest without an email address */
              hasEmail: boolean;
              /** @description Whether this login may set the first password: a verified one, for a name with none that is no site admin */
              canSetPassword: boolean;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/credentials/password": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Changes the password of the protected name this browser is logged in to; this session stays, the others end. `auth.credentialWrong` (403) for a wrong current password; `auth.notProtected` (409); `auth.tooManyAttempts` (429). */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            currentPassword: string;
            newPassword: string;
          };
        };
      };
      responses: {
        /** @description The password changed */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Sets the password of a name without needing the old one, and protects it. Needs a verified login (a join link or a code), not a picked name: `auth.verificationRequired` (403). A name that has a password gets `auth.passwordSet` (409): `PUT` changes it, or a password link replaces it. A site admin is refused with `siteAdmin.passwordLink` (403): their password changes only with the old one or through a password link. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            newPassword: string;
          };
        };
      };
      responses: {
        /** @description The password is set */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/credentials/unprotect": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Removes the password protection. This browser keeps the name through a new claimed session (sets the guest cookie). Errors as for the password change. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            currentPassword: string;
          };
        };
      };
      responses: {
        /** @description The guest the browser still acts as */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The guest the browser now acts as, or null when signed out */
              guestId: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/credentials/username": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Sets or, with null, removes the username that password sign-in accepts besides the email. Usernames are lowercase. `username.taken` (409); `username.invalid` (400). */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            username: string | null;
          };
        };
      };
      responses: {
        /** @description The username now stored */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              username: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/login-sessions": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The signed-in browsers of the guest this browser acts as. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The live login sessions */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description Names the session in DELETE; not the cookie value */
              id: string;
              /** @description True for this browser's own session */
              current: boolean;
              /** @enum {string} */
              assurance: "claimed" | "verified";
              /** @description The browser's user agent, if known */
              device: string | null;
              /** @description ISO instant */
              createdAt: string;
              /** @description ISO instant */
              lastSeenAt: string;
              /** @description ISO instant */
              expiresAt: string;
            }[];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/login-sessions/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** @description Signs one browser of the guest out. Revoking this browser's own session also clears its cookie. `loginSession.notFound` (404) for an id that is not the guest's. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The session ended */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/push/key": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The instance's public push key, needed before a browser can subscribe. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The public key */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description The VAPID key a browser passes to pushManager.subscribe */
              publicKey: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/notifications": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The acting guest's notifications, newest first. */
    get: {
      parameters: {
        query?: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The caller's notifications */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["Notification"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
              /** @description Unread across every page */
              unreadCount: number;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    /** @description Deletes the acting guest's notifications; ids that are not theirs are skipped. */
    delete: {
      parameters: {
        query: {
          /** @description Comma-separated notification ids, at most 100 */
          ids: string;
        };
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/notifications/stream": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description A `text/event-stream` that tells the acting guest's browser when their notifications change, so it need not poll. `event: unread` carries `{unreadCount}`: once as the stream opens and again after every notification created, read or deleted; fetch `GET /me/notifications` for the list. `event: ping` every 25 seconds keeps proxies from closing it; it ends after 10 minutes, and the first message after a reconnect holds the current count. The first message carries `retry: 1000`. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Changes as server-sent events */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "text/event-stream": {
              /** @description Unread across every page */
              unreadCount: number;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/notifications/read": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Marks the acting guest's notifications read; ids that are not theirs are skipped. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            ids: string[];
          };
        };
      };
      responses: {
        /** @description Marked read */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/notifications/{id}/read": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Marks one of the acting guest's notifications read. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The notification, read */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Notification"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/email-settings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Which emails the acting guest receives. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The caller's email settings */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              rsvpChange: boolean;
              hostChange: boolean;
              cohostAdd: boolean;
              proposalJoin: boolean;
              proposalComment: boolean;
              sessionComment: boolean;
              profileComment: boolean;
              commentThread: boolean;
              meetingRequest: boolean;
              meetingResponse: boolean;
              sessionHeadsUp: boolean;
              attendeeCountReminder: boolean;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Replaces which emails the acting guest receives. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            rsvpChange: boolean;
            hostChange: boolean;
            cohostAdd: boolean;
            proposalJoin: boolean;
            proposalComment: boolean;
            sessionComment: boolean;
            profileComment: boolean;
            commentThread: boolean;
            meetingRequest: boolean;
            meetingResponse: boolean;
            sessionHeadsUp: boolean;
            attendeeCountReminder: boolean;
          };
        };
      };
      responses: {
        /** @description Saved */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/push-subscriptions": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Whether the subscription with this endpoint is the acting guest's. Changes nothing. */
    get: {
      parameters: {
        query: {
          endpoint: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Whether this device notifies the caller */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              enabled: boolean;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Remembers a browser's push subscription for the acting guest. Subscriptions are never sent back. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** Format: uri */
            endpoint: string;
            p256dh: string;
            auth: string;
          };
        };
      };
      responses: {
        /** @description Remembered */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Forgets the acting guest's subscription with this endpoint; anyone else's is left alone, and the answer is the same. */
    delete: {
      parameters: {
        query: {
          endpoint: string;
        };
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Forgotten */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/push-devices": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The acting guest's devices with notifications on, oldest first. Endpoints are never sent; pass this browser's to have its row marked current. */
    get: {
      parameters: {
        query?: {
          /** @description This browser's endpoint, so the answer can mark its row */
          endpoint?: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The caller's devices */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: {
                /** @description Opaque; the endpoint itself is never sent back */
                id: string;
                /** @description The push service, the only hint about the device */
                host: string;
                /** Format: date-time */
                createdAt: string;
                /** @description Whether this is the browser that asked */
                current: boolean;
              }[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/me/push-devices/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** @description Turns notifications off for one of the acting guest's devices. An id that is not theirs, or is already gone, gives the same answer. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Turned off */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Every event, past ones included */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              events: components["schemas"]["ListedEvent"][];
              /**
               * Format: date-time
               * @description The server's clock, the dev fake clock included
               */
              now: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The event's settings, phase dates and days. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The event and its days */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              event: components["schemas"]["Event"];
              days: {
                /** Format: date-time */
                start: string;
                /** Format: date-time */
                end: string;
                /**
                 * Format: date-time
                 * @description When sessions may start
                 */
                startBookings: string;
                /**
                 * Format: date-time
                 * @description When sessions must end
                 */
                endBookings: string;
                id: string;
                eventId: string;
                version: number;
              }[];
              moments: {
                id: string;
                dayId: string;
                title: string;
                description: string;
                /** Format: date-time */
                start: string;
                /** Format: date-time */
                end: string;
              }[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/{slug}/snapshot": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The event's schedule, normalized, and `seq`, the last change it includes. `me` holds the RSVPs, meetings and free slots of the guest the `guest` cookie names; it is null without that cookie, or for a protected guest whose cookie is not verified. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          slug: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The snapshot */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Snapshot"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/{slug}/feed": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description A `text/event-stream` of the event's changes after `since` (the snapshot's `seq`), filtered to what the `guest` cookie may see. Each message has `id` = its `seq`, `event` = its type and the message as JSON `data`; a browser's reconnect sends `Last-Event-ID`, which wins over `since`. An `event: reset` message, after which the stream ends, means the resume point cannot be served: load the snapshot again. An `event: ping` as the stream opens and every 25 seconds, its data the server's `now`, keeps proxies from closing it and lets a client notice a dead connection; it ends after 10 minutes. The first message carries `retry: 1000`, so a client reconnects after one second. */
    get: {
      parameters: {
        query?: {
          since?: string;
        };
        header?: never;
        path: {
          slug: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Changes as server-sent events; each `data` is a FeedMessage */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "text/event-stream": components["schemas"]["FeedMessage"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The event with its link and kiosk tokens. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The event */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminEvent"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Replaces the event's settings; phase dates, 1-on-1 settings and the slug stay, and so does the proposal help when omitted. A new slot increment clears declared 1-on-1 availability. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            /** @default  */
            description?: string;
            /** @default  */
            website?: string;
            /** @description Markdown help for people who don't know what to propose; empty restores the default. Omitted: unchanged on edit, default on create */
            proposalHelp?: string;
            /**
             * @description IANA time zone the event's times are shown in
             * @default UTC
             */
            timezone?: string;
            /** @description Minutes */
            maxSessionDuration: number;
            /** @description Break between sessions, in minutes */
            breakMinutes: number;
            /**
             * @description Whether a slot's break comes before or after the session booked into it. Omitted: unchanged on edit, before on create
             * @enum {string}
             */
            breakPlacement?: "before" | "after";
            /** @description One of 15, 30, 45, 60 */
            slotIncrementMinutes: number;
            /** @default false */
            rsvpCapacityHardLimit?: boolean;
            /** @enum {string|null} */
            icon?:
              | "AcademicCapIcon"
              | "BeakerIcon"
              | "BoltIcon"
              | "BookOpenIcon"
              | "BriefcaseIcon"
              | "BuildingOfficeIcon"
              | "CakeIcon"
              | "CalendarIcon"
              | "ChatBubbleLeftIcon"
              | "CloudIcon"
              | "CodeBracketIcon"
              | "CogIcon"
              | "CommandLineIcon"
              | "ComputerDesktopIcon"
              | "CpuChipIcon"
              | "FireIcon"
              | "GlobeAltIcon"
              | "HeartIcon"
              | "HomeIcon"
              | "MicrophoneIcon"
              | "MusicalNoteIcon"
              | "PaintBrushIcon"
              | "RocketLaunchIcon"
              | "SparklesIcon"
              | "StarIcon"
              | "SunIcon"
              | "TrophyIcon"
              | "UserGroupIcon"
              | "WrenchIcon"
              | null;
            /** @description People who sign in through the proxy join this event. Omitted: unchanged on edit, off on create */
            proxyJoins?: boolean;
            /**
             * @description open: picking a name is enough to act; verified: a checked login is needed. Omitted: unchanged on edit, verified on create
             * @enum {string}
             */
            identityMode?: "open" | "verified";
            /**
             * @description public: anyone reads the program; link: only holders of the event link; participants: only signed-in members. People are for insiders in every case. participants cannot go with open identity. Omitted: unchanged on edit, public on create
             * @enum {string}
             */
            readAccess?: "public" | "link" | "participants";
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated event */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminEvent"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["AdminEvent"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Deletes the event with its days, proposals, sessions and everything attached. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Creates an event; its URL slug is derived from the name. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            /** @default  */
            description?: string;
            /** @default  */
            website?: string;
            /** @description Markdown help for people who don't know what to propose; empty restores the default. Omitted: unchanged on edit, default on create */
            proposalHelp?: string;
            /**
             * @description IANA time zone the event's times are shown in
             * @default UTC
             */
            timezone?: string;
            /** @description Minutes */
            maxSessionDuration: number;
            /** @description Break between sessions, in minutes */
            breakMinutes: number;
            /**
             * @description Whether a slot's break comes before or after the session booked into it. Omitted: unchanged on edit, before on create
             * @enum {string}
             */
            breakPlacement?: "before" | "after";
            /** @description One of 15, 30, 45, 60 */
            slotIncrementMinutes: number;
            /** @default false */
            rsvpCapacityHardLimit?: boolean;
            /** @enum {string|null} */
            icon?:
              | "AcademicCapIcon"
              | "BeakerIcon"
              | "BoltIcon"
              | "BookOpenIcon"
              | "BriefcaseIcon"
              | "BuildingOfficeIcon"
              | "CakeIcon"
              | "CalendarIcon"
              | "ChatBubbleLeftIcon"
              | "CloudIcon"
              | "CodeBracketIcon"
              | "CogIcon"
              | "CommandLineIcon"
              | "ComputerDesktopIcon"
              | "CpuChipIcon"
              | "FireIcon"
              | "GlobeAltIcon"
              | "HeartIcon"
              | "HomeIcon"
              | "MicrophoneIcon"
              | "MusicalNoteIcon"
              | "PaintBrushIcon"
              | "RocketLaunchIcon"
              | "SparklesIcon"
              | "StarIcon"
              | "SunIcon"
              | "TrophyIcon"
              | "UserGroupIcon"
              | "WrenchIcon"
              | null;
            /** @description People who sign in through the proxy join this event. Omitted: unchanged on edit, off on create */
            proxyJoins?: boolean;
            /**
             * @description open: picking a name is enough to act; verified: a checked login is needed. Omitted: unchanged on edit, verified on create
             * @enum {string}
             */
            identityMode?: "open" | "verified";
            /**
             * @description public: anyone reads the program; link: only holders of the event link; participants: only signed-in members. People are for insiders in every case. participants cannot go with open identity. Omitted: unchanged on edit, public on create
             * @enum {string}
             */
            readAccess?: "public" | "link" | "participants";
          };
        };
      };
      responses: {
        /** @description The new event */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminEvent"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/phases": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * Format: date-time
             * @description null clears it
             */
            proposalPhaseStart: string | null;
            /**
             * Format: date-time
             * @description null clears it
             */
            proposalPhaseEnd: string | null;
            /**
             * Format: date-time
             * @description null clears it
             */
            votingPhaseStart: string | null;
            /**
             * Format: date-time
             * @description null clears it
             */
            votingPhaseEnd: string | null;
            /**
             * Format: date-time
             * @description null clears it
             */
            schedulingPhaseStart: string | null;
            /**
             * Format: date-time
             * @description null clears it
             */
            schedulingPhaseEnd: string | null;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated event */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminEvent"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["AdminEvent"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/rotate-link": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Replaces the event link or the kiosk link with a new secret. Everyone holding the old one loses access. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * @description link: the event link; kiosk: the program-only kiosk link
             * @enum {string}
             */
            kind: "link" | "kiosk";
          };
        };
      };
      responses: {
        /** @description The event with its new link */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminEvent"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/days": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** Format: date-time */
            start: string;
            /** Format: date-time */
            end: string;
            /**
             * Format: date-time
             * @description When sessions may start
             */
            startBookings: string;
            /**
             * Format: date-time
             * @description When sessions must end
             */
            endBookings: string;
          };
        };
      };
      responses: {
        /** @description The new day */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** Format: date-time */
              start: string;
              /** Format: date-time */
              end: string;
              /**
               * Format: date-time
               * @description When sessions may start
               */
              startBookings: string;
              /**
               * Format: date-time
               * @description When sessions must end
               */
              endBookings: string;
              id: string;
              eventId: string;
              version: number;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/days/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Refused while a session scheduled in the day would fall outside it. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** Format: date-time */
            start: string;
            /** Format: date-time */
            end: string;
            /**
             * Format: date-time
             * @description When sessions may start
             */
            startBookings: string;
            /**
             * Format: date-time
             * @description When sessions must end
             */
            endBookings: string;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated day */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** Format: date-time */
              start: string;
              /** Format: date-time */
              end: string;
              /**
               * Format: date-time
               * @description When sessions may start
               */
              startBookings: string;
              /**
               * Format: date-time
               * @description When sessions must end
               */
              endBookings: string;
              id: string;
              eventId: string;
              version: number;
            };
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: {
                /** Format: date-time */
                start: string;
                /** Format: date-time */
                end: string;
                /**
                 * Format: date-time
                 * @description When sessions may start
                 */
                startBookings: string;
                /**
                 * Format: date-time
                 * @description When sessions must end
                 */
                endBookings: string;
                id: string;
                eventId: string;
                version: number;
              };
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Deletes the day and every session overlapping it. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/moments": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Makes one shared moment on each of the days. A moment paints a band across every room and blocks nothing. Nothing is made if one day refuses the times. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            title: string;
            /** @default  */
            description?: string;
            /** @description HH:mm in the event's time zone, on the moment's day */
            startTime: string;
            /** @description HH:mm in the event's time zone, on the moment's day */
            endTime: string;
            /** @description One moment is made on each of these days */
            dayIds: string[];
          };
        };
      };
      responses: {
        /** @description The new moments, one per day */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              id: string;
              dayId: string;
              title: string;
              description: string;
              /** Format: date-time */
              start: string;
              /** Format: date-time */
              end: string;
            }[];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/moments/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            title: string;
            /** @default  */
            description?: string;
            /** @description HH:mm in the event's time zone, on the moment's day */
            startTime: string;
            /** @description HH:mm in the event's time zone, on the moment's day */
            endTime: string;
          };
        };
      };
      responses: {
        /** @description The updated moment */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              id: string;
              dayId: string;
              title: string;
              description: string;
              /** Format: date-time */
              start: string;
              /** Format: date-time */
              end: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/locations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Every location in display order, hidden ones included; with `eventId`, those assigned to that event. */
    get: {
      parameters: {
        query?: {
          eventId?: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The locations */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              locations: components["schemas"]["Location"][];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Adds a location after the others; its image is set with PUT /admin/locations/{id}/image. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            capacity: number;
            /** @default  */
            description?: string;
            areaDescription?: string;
            /** @default slate */
            color?: string;
            /** @default false */
            bookable?: boolean;
            /** @default [] */
            eventIds?: string[];
          };
        };
      };
      responses: {
        /** @description The new location */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Location"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/locations/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Replaces the location's fields and events; its image and place in the order stay. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            capacity: number;
            /** @default  */
            description?: string;
            areaDescription?: string;
            /** @default slate */
            color?: string;
            /** @default false */
            bookable?: boolean;
            /** @default [] */
            eventIds?: string[];
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated location */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Location"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Location"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/locations/{id}/image": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Replaces the location's image. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "multipart/form-data": {
            /**
             * Format: binary
             * @description JPEG, PNG or WebP, at most 15 MiB, any size; stored cropped to 4:3
             */
            image: string;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: string;
          };
        };
      };
      responses: {
        /** @description The location with its new image */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Location"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Location"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Removes the location's image. */
    delete: {
      parameters: {
        query: {
          /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
          expectedVersion: string;
        };
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The location without an image */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["Location"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Location"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/locations/{id}/move": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Swaps the location with its neighbour in the display order. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @enum {string} */
            direction: "up" | "down";
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description Every location in the new order; unchanged when already at that end */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              locations: components["schemas"]["Location"][];
            };
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["Location"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/locations/assign": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            locationIds: string[];
          };
        };
      };
      responses: {
        /** @description Assigned */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/locations/remove": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            locationIds: string[];
          };
        };
      };
      responses: {
        /** @description Removed */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/location-unavailability": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description When the event's rooms cannot be booked, ordered by start. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The periods */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              periods: components["schemas"]["Unavailability"][];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Marks the rooms, all assigned to the event, unavailable for one period. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            locationIds: string[];
            /** Format: date-time */
            start: string;
            /** Format: date-time */
            end: string;
          };
        };
      };
      responses: {
        /** @description The new periods, one per room */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              periods: components["schemas"]["Unavailability"][];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/location-unavailability/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/guests": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Every guest with their email and the events they belong to, in id order. */
    get: {
      parameters: {
        query?: {
          /** @description How many items to answer at most */
          limit?: number;
          /** @description The `nextCursor` of the previous page; left out for the first */
          cursor?: string;
        };
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The guests */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              items: components["schemas"]["AdminGuest"][];
              /** @description Pass as `cursor` for the next page; null on the last */
              nextCursor: string | null;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    /** @description Adds a guest; an email another guest has (in any case) is 409 guest.emailTaken. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The events the guest belongs to. On an edit it replaces the guest's events; omit it to keep them */
            eventIds?: string[];
            name: string;
            /** @description Omit, null or blank for a guest without an email */
            email?: string | null;
            /** @description The sign-in name, unique; null clears it, and an edit that omits it keeps it */
            username?: string | null;
          };
        };
      };
      responses: {
        /** @description The new guest */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminGuest"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/guests/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Replaces the guest's name and email. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description The events the guest belongs to. On an edit it replaces the guest's events; omit it to keep them */
            eventIds?: string[];
            name: string;
            /** @description Omit, null or blank for a guest without an email */
            email?: string | null;
            /** @description The sign-in name, unique; null clears it, and an edit that omits it keeps it */
            username?: string | null;
            /** @description The version the edit was made from; a later change refuses it with `<subject>.versionConflict` */
            expectedVersion: number;
          };
        };
      };
      responses: {
        /** @description The updated guest */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminGuest"];
          };
        };
        /** @description A conflict; `<subject>.versionConflict`, with `current`, when the subject changed since `expectedVersion` */
        409: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": {
              type: string;
              title: string;
              status: number;
              code: string;
              detail?: string;
              errors?: {
                path: string;
                message: string;
              }[];
              current?: components["schemas"]["AdminGuest"];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Deletes the guest with their votes, RSVPs, hosting and meetings; their comments stay without an author. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/guests/{id}/site-admin": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Grants or revokes the site-admin role, which also protects the guest's name. Revoking the last site admin is 409 siteAdmin.last. `resetPassword` also takes away the password the guest has. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            siteAdmin: boolean;
            /** @description While granting the role to someone not yet a site admin: removes the password and ends the guest's sessions, so only a password link or an emailed code lets them in */
            resetPassword?: boolean;
          };
        };
      };
      responses: {
        /** @description The updated guest */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": components["schemas"]["AdminGuest"];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/guests/{id}/password-link": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Makes a link to set the guest's password, for the admin to hand over; it ends the guest's earlier password link and signs no one in. The token is shown only in this answer. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The new link */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description Shown once; put it in `/auth/reset?guest={id}&token={token}`. Works once, for 24 hours, and ends the earlier link. */
              token: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/guests/{id}/password-link/mail": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Makes a password link, valid 24 hours, and mails it to the guest. `guest.noEmail` (409) without an email; `auth.mailUnavailable` (503) when the server cannot send email; `auth.mailFailed` (503) when sending failed. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Sent */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/guests/{id}/test-email": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Mails the guest a test message; a mail server failure is 503 mail.failed. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Sent */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/guests/import": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Creates the CSV's guests not yet known by email and adds every row's guest to the events. Any bad row refuses the whole file with 400 guestImport.invalid, one `errors` entry per problem. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description A header row naming `name` and `email` columns, then one guest per row; a blank email is a guest without one */
            csv: string;
            eventIds: string[];
          };
        };
      };
      responses: {
        /** @description Imported */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              created: number;
              /** @description Rows matching a guest by email, or by exact name when blank, left unchanged but assigned */
              existing: number;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/guests/assign": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            guestIds: string[];
          };
        };
      };
      responses: {
        /** @description Assigned */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/labels": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The event's labels, in order */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              name: string;
              /** @default  */
              description: string;
              /** @enum {string} */
              color:
                | "slate"
                | "red"
                | "orange"
                | "amber"
                | "green"
                | "teal"
                | "blue"
                | "violet";
              id: string;
              eventId: string;
              /** @description Guests of the event wearing it */
              guestIds: string[];
            }[];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            /** @default  */
            description?: string;
            /** @enum {string} */
            color:
              | "slate"
              | "red"
              | "orange"
              | "amber"
              | "green"
              | "teal"
              | "blue"
              | "violet";
          };
        };
      };
      responses: {
        /** @description The new label */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              name: string;
              /** @default  */
              description: string;
              /** @enum {string} */
              color:
                | "slate"
                | "red"
                | "orange"
                | "amber"
                | "green"
                | "teal"
                | "blue"
                | "violet";
              id: string;
              eventId: string;
              /** @description Guests of the event wearing it */
              guestIds: string[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/labels/{id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            name: string;
            /** @default  */
            description?: string;
            /** @enum {string} */
            color:
              | "slate"
              | "red"
              | "orange"
              | "amber"
              | "green"
              | "teal"
              | "blue"
              | "violet";
          };
        };
      };
      responses: {
        /** @description The updated label */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              name: string;
              /** @default  */
              description: string;
              /** @enum {string} */
              color:
                | "slate"
                | "red"
                | "orange"
                | "amber"
                | "green"
                | "teal"
                | "blue"
                | "violet";
              id: string;
              eventId: string;
              /** @description Guests of the event wearing it */
              guestIds: string[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    /** @description Removes the label from every guest wearing it. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description Deleted */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/guests/{guestId}/labels": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** @description Replaces the labels the guest wears in this event. 400 `guest.notInEvent` for a guest outside it, 404 `label.notFound` for a label of another event. Answers with all the event's labels. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description All the labels the guest wears in this event */
            labelIds: string[];
          };
        };
      };
      responses: {
        /** @description The event's labels, in order */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              name: string;
              /** @default  */
              description: string;
              /** @enum {string} */
              color:
                | "slate"
                | "red"
                | "orange"
                | "amber"
                | "green"
                | "teal"
                | "blue"
                | "violet";
              id: string;
              eventId: string;
              /** @description Guests of the event wearing it */
              guestIds: string[];
            }[];
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/guests/{guestId}/join-link": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Makes a personal join link for the guest, ending their earlier one for this event, and emails the guest that a new link exists (never the link). The token is shown only in this answer. */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path: {
          id: string;
          guestId: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The new link */
        201: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description Shown once; put it in `/join/{token}`. Ends the earlier link. */
              token: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/join-links/mail": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Makes a new join link for each of the `guestIds` (every guest of the event when omitted) and mails it to them, ending their earlier ones. Guests without an email are counted, not mailed. A link is made before its mail is sent, so a failed send leaves the guest with a link they never got: mail again. Unknown ids are 400 `guest.unknown`. `auth.mailUnavailable` (503) when the server cannot send email. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /** @description Omit to mail every guest of the event */
            guestIds?: string[];
          };
        };
      };
      responses: {
        /** @description How many were mailed */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              sent: number;
              withoutEmail: number;
              failed: number;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/guests/remove": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            guestIds: string[];
          };
        };
      };
      responses: {
        /** @description Removed */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/site": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The site's title, description and venue map, and whether the server can send email. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The site settings */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              title: string;
              description: string;
              /** @description Empty when there is no map */
              mapImageUrl: string;
              /** @description False when the server cannot send email */
              emailEnabled: boolean;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/settings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The site's title, description and venue map. */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The site settings */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              title: string;
              description: string;
              /** @description Empty when there is no map */
              mapImageUrl: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Replaces the title and description; the map is replaced by `image`, removed by `removeMap`, or else kept. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "multipart/form-data": {
            title: string;
            description?: string;
            /**
             * Format: binary
             * @description The venue map: JPEG, PNG or WebP, at most 5 MiB
             */
            image?: string;
            /**
             * @description Removes the map when no image is sent
             * @enum {string}
             */
            removeMap?: "true" | "false" | "on";
          };
        };
      };
      responses: {
        /** @description The saved settings */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              title: string;
              description: string;
              /** @description Empty when there is no map */
              mapImageUrl: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/proxy-sign-in": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The sign-in through a proxy, and what this request carried (never the secret). */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The proxy sign-in settings */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              enabled: boolean;
              /** @description The request header that carries the email */
              headerName: string;
              /** @description IPs or CIDR ranges of the proxy; empty means no address check */
              addresses: string[];
              /** @description Where Sign out leads; empty hides it */
              logoutUrl: string;
              /** @description Whether site admins sign in through the proxy */
              siteAdmins: boolean;
              /** @description Whether an email no person has makes a new person */
              createPeople: boolean;
              /** @description The header with a new person's name; empty uses the email */
              nameHeader: string;
              /** @description Whether a secret is required of the proxy */
              secretSet: boolean;
              /** @description What this request carried; null while the sign-in is off */
              ownRequest: {
                headerSeen: boolean;
                trusted: boolean;
              } | null;
              /** @description Whether SB_DISABLE_PROXY_SIGN_IN makes the server ignore these settings */
              disabledByEnvironment: boolean;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Replaces the proxy sign-in options; the secret is kept. */
    put: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            enabled: boolean;
            /** @description The request header that carries the email */
            headerName: string;
            /** @description IPs or CIDR ranges of the proxy; empty means no address check */
            addresses: string[];
            /** @description Where Sign out leads; empty hides it */
            logoutUrl: string;
            /** @description Whether site admins sign in through the proxy */
            siteAdmins: boolean;
            /** @description Whether an email no person has makes a new person */
            createPeople: boolean;
            /** @description The header with a new person's name; empty uses the email */
            nameHeader: string;
          };
        };
      };
      responses: {
        /** @description The saved settings */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              enabled: boolean;
              /** @description The request header that carries the email */
              headerName: string;
              /** @description IPs or CIDR ranges of the proxy; empty means no address check */
              addresses: string[];
              /** @description Where Sign out leads; empty hides it */
              logoutUrl: string;
              /** @description Whether site admins sign in through the proxy */
              siteAdmins: boolean;
              /** @description Whether an email no person has makes a new person */
              createPeople: boolean;
              /** @description The header with a new person's name; empty uses the email */
              nameHeader: string;
              /** @description Whether a secret is required of the proxy */
              secretSet: boolean;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/proxy-sign-in/secret": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** @description Makes a new secret the proxy must send in `X-SchellingBoard-Proxy-Secret`, replacing any earlier one. It is shown only in this answer. */
    post: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The new secret */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              /** @description Shown once; only its hash is kept */
              secret: string;
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    /** @description Stops requiring a secret of the proxy. */
    delete: {
      parameters: {
        query?: never;
        header?: {
          /** @description Retries with the same key get the first response (24 h) */
          "idempotency-key"?: string;
        };
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The secret is removed */
        204: {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/updates": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The running release and the newest published one; null for anyone but the admin, so a page can ask without being refused. The server looks the latest up on GitHub at most once a day (`SB_UPDATE_CHECK=false` turns that off). */
    get: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The running and the latest release */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              current: {
                version: string;
                /** @description `YYYY-MM-DD`; null when the release is not known to have one */
                date: string | null;
              };
              /** @description Null until the latest release has been looked up, or if it cannot be */
              latest: {
                version: string;
                /** @description `YYYY-MM-DD`; null when the release is not known to have one */
                date: string | null;
              } | null;
              updateAvailable: boolean;
            } | null;
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/stats": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description The event's statistics: every table, the active filter in one line and the locations and hosts a filter can leave out. Site admins only. */
    get: {
      parameters: {
        query?: {
          /** @description Comma-separated location ids to leave out */
          excludeLocations?: string;
          /** @description Comma-separated guest ids of hosts to leave out */
          excludeHosts?: string;
          /** @description Comma-separated session origins to leave out: blocker, proposal, organizer, spontaneous. Absent means blocker; empty means none */
          excludeOrigins?: string;
        };
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The statistics */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/json": {
              event: {
                id: string;
                name: string;
                slug: string;
              };
              /** @description What the active filter leaves out; the client words it */
              filterSummary: {
                /** @description Locations left out */
                locations: number;
                /** @description Hosts left out */
                hosts: number;
                /** @description Origins left out */
                origins: (
                  "blocker" | "proposal" | "organizer" | "spontaneous"
                )[];
              };
              filterOptions: {
                locations: {
                  id: string;
                  name: string;
                }[];
                hosts: {
                  id: string;
                  name: string;
                }[];
              };
              tables: {
                /** @description Stable name of the table, also its CSV file name */
                id: string;
                /** @description Id of the table's title; the client turns it into text */
                titleId: string;
                columns: {
                  key: string;
                  /** @description Id of the column's heading; the client turns it into text */
                  labelId: string;
                  /**
                   * @description A percent is a number from 0 to 100. A null cell means No data. A label cell holds a text id, or `id:param` when the text embeds one raw value; the client turns it into text
                   * @enum {string}
                   */
                  type:
                    | "text"
                    | "integer"
                    | "number"
                    | "percent"
                    | "minutes"
                    | "datetime"
                    | "boolean"
                    | "label";
                }[];
                rows: (string | number | boolean | null)[][];
              }[];
            };
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/stats/{file}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description One statistics table as CSV (UTF-8 with a byte order mark). */
    get: {
      parameters: {
        query?: {
          /** @description Comma-separated location ids to leave out */
          excludeLocations?: string;
          /** @description Comma-separated guest ids of hosts to leave out */
          excludeHosts?: string;
          /** @description Comma-separated session origins to leave out: blocker, proposal, organizer, spontaneous. Absent means blocker; empty means none */
          excludeOrigins?: string;
        };
        header?: never;
        path: {
          id: string;
          /** @description The table id and `.csv`, e.g. `overview-funnel.csv` */
          file: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The table as CSV */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "text/csv": string;
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin/events/{id}/stats.zip": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** @description Every statistics table as CSV, plus an `about.txt` with the filter and the caveats. */
    get: {
      parameters: {
        query?: {
          /** @description Comma-separated location ids to leave out */
          excludeLocations?: string;
          /** @description Comma-separated guest ids of hosts to leave out */
          excludeHosts?: string;
          /** @description Comma-separated session origins to leave out: blocker, proposal, organizer, spontaneous. Absent means blocker; empty means none */
          excludeOrigins?: string;
        };
        header?: never;
        path: {
          id: string;
        };
        cookie?: never;
      };
      requestBody?: never;
      responses: {
        /** @description The ZIP archive */
        200: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/zip": string;
          };
        };
        /** @description Problem details (RFC 9457); clients branch on `code` */
        default: {
          headers: {
            [name: string]: unknown;
          };
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
      };
    };
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
}
export type webhooks = Record<string, never>;
export interface components {
  schemas: {
    Session: {
      id: string;
      eventId: string;
      title: string;
      description: string;
      /** Format: date-time */
      startTime: string | null;
      /** Format: date-time */
      endTime: string | null;
      capacity: number;
      adminManaged: boolean;
      blocker: boolean;
      closed: boolean;
      proposalId: string | null;
      hosts: {
        id: string;
        name: string;
      }[];
      locations: {
        id: string;
        name: string;
        color: string;
      }[];
      numRsvps: number;
      version: number;
    };
    Problem: {
      type: string;
      title: string;
      status: number;
      code: string;
      detail?: string;
      errors?: {
        path: string;
        message: string;
      }[];
    };
    Rsvp: {
      id: string;
      sessionId: string;
      guestId: string;
    };
    Proposal: {
      id: string;
      eventId: string;
      title: string;
      description: string | null;
      durationMinutes: number | null;
      /** Format: date-time */
      createdTime: string;
      /** Format: date-time */
      updatedTime: string;
      hosts: {
        id: string;
        name: string;
      }[];
      cohostWanted: boolean;
      cohostWantedNote: string | null;
      sessionIds: string[];
      /** @description The public tally, from the scheduling phase on; skip votes are only in the breakdown */
      tally: {
        interested: number;
        maybe: number;
      } | null;
      /** @description How many votes, skips included: the list sorts by it. Sent in the voting phase, and to admins in every phase */
      votesCount: number | null;
      /** @description From the scheduling phase on, shown to a proposal's hosts, and to everyone for a proposal nobody hosts */
      breakdown: {
        attendees: number;
        interested: number;
        maybe: number;
        skip: number;
        votes: number;
        votesPctOfAttendees: number | null;
        nonVoters: number;
        nonVotersPctOfAttendees: number | null;
        interestedPctOfVotes: number | null;
        maybePctOfVotes: number | null;
        skipPctOfVotes: number | null;
        /** @description A very rough 50% range of how many people to expect */
        estimatedAttendance: {
          low: number;
          high: number;
        } | null;
        /** @enum {string|null} */
        noEstimateReason:
          "low-turnout" | "no-interest" | "unknown-event" | null;
      } | null;
      version: number;
    };
    Vote: {
      id: string;
      proposalId: string;
      guestId: string;
      /** @enum {string} */
      choice: "interested" | "maybe" | "skip";
    };
    Comment: {
      id: string;
      parentId: string | null;
      body: string;
      /** @description A deleted comment with replies stays in the thread, without body or author */
      deleted: boolean;
      /** @description Whether the acting guest may delete it: its author, the owner of what it is on, or an admin */
      canDelete: boolean;
      /** Format: date-time */
      createdTime: string;
      /** Format: date-time */
      editedTime: string | null;
      author: {
        id: string;
        name: string;
      } | null;
      /** @description Who liked the comment, oldest first */
      likes: {
        id: string;
        name: string;
        avatarUrl: string | null;
      }[];
    };
    MyComment: {
      id: string;
      /** @enum {string} */
      kind: "proposal" | "session" | "profile";
      /** @description The proposal's or session's title, or the profile owner's name */
      subjectTitle: string;
      subjectId: string;
      /** @description Null for a profile, which belongs to no event */
      event: {
        name: string;
        slug: string;
      } | null;
      body: string;
      /** Format: date-time */
      createdTime: string;
      replyCount: number;
      likeCount: number;
    };
    Meeting: {
      id: string;
      /**
       * @description expired: a request nobody answered before its slot began
       * @enum {string}
       */
      status: "pending" | "accepted" | "declined" | "canceled" | "expired";
      /**
       * @description Which side the caller is on; only a recipient can answer
       * @enum {string}
       */
      role: "requester" | "recipient";
      otherId: string;
      otherName: string;
      /** Format: date-time */
      slotStart: string;
      /** Format: date-time */
      slotEnd: string;
      /** @description In the event's time zone */
      dayLabel: string;
      /** @description In the event's time zone */
      timeLabel: string;
      meetingPoint: string;
      message: string;
      /** @description What the canceller said, if anything; empty otherwise */
      cancelNote: string;
      /** @description Either party's commitments in the slot */
      clashes: {
        guestName: string;
        /** @enum {string} */
        kind: "hosting" | "attending" | "meeting" | "busy";
        title: string | null;
        isViewer: boolean;
      }[];
    };
    MeetingOptions: {
      /** @description One per shared event where 1-on-1s are open but the guest has declared no slots */
      nudges: {
        eventId: string;
        eventName: string;
        /**
         * @description asked: the caller already asked them at this event
         * @enum {string}
         */
        state: "canAsk" | "asked";
      }[];
      /** @description One per event the caller and the guest share where 1-on-1s are open and the guest is bookable */
      options: {
        eventId: string;
        eventName: string;
        timezone: string;
        meetingPoints: {
          id: string;
          name: string;
          description: string;
        }[];
        lengths: {
          slotCount: number;
          minutes: number;
          days: {
            id: string;
            /** @description English; clients may build their own from start and end */
            label: string;
            start: string;
            end: string;
            slots: {
              start: string;
              label: string;
              /** @enum {string} */
              state: "available" | "busy" | "unavailable";
              /** @description Empty unless the slot is busy */
              clashes: {
                guestName: string;
                /** @enum {string} */
                kind: "hosting" | "attending" | "meeting" | "busy";
                title: string | null;
                isViewer: boolean;
              }[];
            }[];
          }[];
        }[];
      }[];
    };
    AdminEvent: {
      id: string;
      slug: string;
      name: string;
      description: string;
      website: string;
      /** @description Empty means the default text applies */
      proposalHelp: string;
      timezone: string;
      maxSessionDuration: number;
      breakMinutes: number;
      /** @enum {string} */
      breakPlacement: "before" | "after";
      slotIncrementMinutes: number;
      rsvpCapacityHardLimit: boolean;
      icon: string | null;
      proxyJoins: boolean;
      /** @enum {string} */
      identityMode: "open" | "verified";
      /** @enum {string} */
      readAccess: "public" | "link" | "participants";
      meetingsEnabled: boolean;
      maxOpenMeetingRequests: number;
      /** Format: date-time */
      firstDayStart: string | null;
      /** Format: date-time */
      lastDayStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      proposalPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      proposalPhaseEnd: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      votingPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      votingPhaseEnd: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      schedulingPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      schedulingPhaseEnd: string | null;
      version: number;
      /** @description Secret in the event link */
      linkToken: string;
      /** @description Secret in the kiosk link, which reads the program only */
      kioskToken: string;
    };
    PublicProfile: {
      id: string;
      name: string;
      aboutMe: string | null;
      avatarUrl: string | null;
      pronouns: string | null;
      basedIn: string | null;
      prompts:
        | {
            prompt: string;
            answer: string;
          }[]
        | null;
      languages: string[] | null;
      contacts:
        | {
            /** @enum {string} */
            type:
              | "email"
              | "phone"
              | "whatsapp"
              | "signal"
              | "telegram"
              | "discord"
              | "website"
              | "other";
            label?: string;
            value: string;
          }[]
        | null;
      /** Format: date-time */
      profileUpdatedAt: string | null;
      version: number;
    };
    Attendee: {
      id: string;
      name: string;
      aboutMe: string | null;
      avatarUrl: string | null;
      pronouns: string | null;
      basedIn: string | null;
      prompts:
        | {
            prompt: string;
            answer: string;
          }[]
        | null;
      languages: string[] | null;
      contacts:
        | {
            /** @enum {string} */
            type:
              | "email"
              | "phone"
              | "whatsapp"
              | "signal"
              | "telegram"
              | "discord"
              | "website"
              | "other";
            label?: string;
            value: string;
          }[]
        | null;
      /** Format: date-time */
      profileUpdatedAt: string | null;
      version: number;
      /** @description Hosts a session at any event */
      isHost: boolean;
      /** @description Can be asked for a 1-on-1 at some event */
      openToMeetings: boolean;
      /** @description Taking this name asks for a password or an emailed code */
      authProtected: boolean;
    };
    ProfileActivity: {
      /** @description Sessions, at any event */
      hosting: {
        id: string;
        title: string;
        /** @description The address segment of the item's event */
        eventSlug: string;
      }[];
      /** @description Proposals, at any event */
      proposals: {
        id: string;
        title: string;
        /** @description The address segment of the item's event */
        eventSlug: string;
      }[];
    };
    Notification: {
      id: string;
      /** @enum {string} */
      type:
        | "rsvpChange"
        | "hostChange"
        | "cohostAdd"
        | "proposalJoin"
        | "proposalComment"
        | "sessionComment"
        | "profileComment"
        | "commentThread"
        | "meetingRequest"
        | "meetingResponse"
        | "sessionHeadsUp"
        | "attendeeCountReminder";
      text: string;
      /** @description Site-relative path to what happened */
      url: string;
      /** Format: date-time */
      createdAt: string;
      /** Format: date-time */
      readAt: string | null;
    };
    ListedEvent: {
      id: string;
      slug: string;
      name: string;
      description: string;
      website: string;
      /** @description Empty means the default text applies */
      proposalHelp: string;
      timezone: string;
      maxSessionDuration: number;
      breakMinutes: number;
      /** @enum {string} */
      breakPlacement: "before" | "after";
      slotIncrementMinutes: number;
      rsvpCapacityHardLimit: boolean;
      icon: string | null;
      proxyJoins: boolean;
      /** @enum {string} */
      identityMode: "open" | "verified";
      /** @enum {string} */
      readAccess: "public" | "link" | "participants";
      meetingsEnabled: boolean;
      maxOpenMeetingRequests: number;
      /** Format: date-time */
      firstDayStart: string | null;
      /** Format: date-time */
      lastDayStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      proposalPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      proposalPhaseEnd: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      votingPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      votingPhaseEnd: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      schedulingPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      schedulingPhaseEnd: string | null;
      version: number;
      /**
       * @description What the viewer reads of this event: the program only, or the people too
       * @enum {string}
       */
      access: "program" | "insider";
    };
    Event: {
      id: string;
      slug: string;
      name: string;
      description: string;
      website: string;
      /** @description Empty means the default text applies */
      proposalHelp: string;
      timezone: string;
      maxSessionDuration: number;
      breakMinutes: number;
      /** @enum {string} */
      breakPlacement: "before" | "after";
      slotIncrementMinutes: number;
      rsvpCapacityHardLimit: boolean;
      icon: string | null;
      proxyJoins: boolean;
      /** @enum {string} */
      identityMode: "open" | "verified";
      /** @enum {string} */
      readAccess: "public" | "link" | "participants";
      meetingsEnabled: boolean;
      maxOpenMeetingRequests: number;
      /** Format: date-time */
      firstDayStart: string | null;
      /** Format: date-time */
      lastDayStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      proposalPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      proposalPhaseEnd: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      votingPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      votingPhaseEnd: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      schedulingPhaseStart: string | null;
      /**
       * Format: date-time
       * @description null clears it
       */
      schedulingPhaseEnd: string | null;
      version: number;
    };
    Snapshot: {
      /** @description Resume the feed after this */
      seq: number;
      /**
       * Format: date-time
       * @description The server's clock, the dev fake clock included
       */
      now: string;
      event: components["schemas"]["Event"];
      days: {
        /** Format: date-time */
        start: string;
        /** Format: date-time */
        end: string;
        /**
         * Format: date-time
         * @description When sessions may start
         */
        startBookings: string;
        /**
         * Format: date-time
         * @description When sessions must end
         */
        endBookings: string;
        id: string;
        eventId: string;
        version: number;
      }[];
      moments: {
        id: string;
        dayId: string;
        title: string;
        description: string;
        /** Format: date-time */
        start: string;
        /** Format: date-time */
        end: string;
      }[];
      locations: components["schemas"]["SnapshotLocation"][];
      unavailability: components["schemas"]["Unavailability"][];
      /** @description Members and session hosts */
      guests: components["schemas"]["SnapshotGuest"][];
      /** @description The event's labels and who wears them; empty without people */
      labels: {
        name: string;
        /** @default  */
        description: string;
        /** @enum {string} */
        color:
          | "slate"
          | "red"
          | "orange"
          | "amber"
          | "green"
          | "teal"
          | "blue"
          | "violet";
        id: string;
        eventId: string;
        /** @description Guests of the event wearing it */
        guestIds: string[];
      }[];
      sessions: components["schemas"]["SnapshotSession"][];
      /** @description RSVPs by session */
      counts: {
        [key: string]: number;
      };
      /** @description Fields every viewer sees; the tally and the vote breakdown are not here */
      proposals: components["schemas"]["SnapshotProposal"][];
      meetingPoints: {
        id: string;
        eventId: string;
        name: string;
        description: string;
        sortIndex: number;
        version: number;
      }[];
      me: {
        guestId: string;
        rsvps: components["schemas"]["Rsvp"][];
        /** @description Private bookmarks and hidden sessions */
        marks: components["schemas"]["SessionMark"][];
        votes: components["schemas"]["OwnVote"][];
        meetings: {
          id: string;
          eventId: string;
          requesterId: string;
          recipientId: string;
          /** Format: date-time */
          slotStart: string;
          /** Format: date-time */
          slotEnd: string;
          meetingPoint: string;
          message: string;
          cancelNote: string;
          /** @enum {string} */
          status: "pending" | "accepted" | "declined" | "canceled";
          /** Format: date-time */
          createdAt: string;
          /** Format: date-time */
          respondedAt: string | null;
        }[];
        /** @description The other party of each own meeting */
        meetingGuests: components["schemas"]["EventGuest"][];
        availability: string[];
      } | null;
    };
    SnapshotLocation: {
      id: string;
      name: string;
      description: string;
      areaDescription: string | null;
      capacity: number;
      color: string;
      /** @description false hides it from attendees' booking */
      bookable: boolean;
      imageUrl: string;
      sortIndex: number;
      /** @description Goes up with every change, its events and place included */
      version: number;
    };
    Unavailability: {
      id: string;
      eventId: string;
      locationId: string;
      /** Format: date-time */
      start: string;
      /** Format: date-time */
      end: string;
    };
    SnapshotGuest: {
      id: string;
      name: string;
      avatarUrl: string | null;
      aboutMe: string | null;
      authProtected: boolean;
      profileVersion: number;
      /** @description false for a host who is not one */
      member: boolean;
    };
    SnapshotSession: {
      id: string;
      eventId: string;
      title: string;
      description: string;
      /** Format: date-time */
      startTime: string | null;
      /** Format: date-time */
      endTime: string | null;
      capacity: number;
      adminManaged: boolean;
      blocker: boolean;
      closed: boolean;
      proposalId: string | null;
      version: number;
      hostIds: string[];
      locationIds: string[];
    };
    SnapshotProposal: {
      id: string;
      eventId: string;
      title: string;
      description: string | null;
      durationMinutes: number | null;
      /** Format: date-time */
      createdTime: string;
      /** Format: date-time */
      updatedTime: string;
      hosts: {
        id: string;
        name: string;
      }[];
      cohostWanted: boolean;
      cohostWantedNote: string | null;
      version: number;
    };
    SessionMark: {
      sessionId: string;
      /** @enum {string} */
      kind: "bookmark" | "hidden";
    };
    OwnVote: {
      proposalId: string;
      /** @enum {string} */
      choice: "interested" | "maybe" | "skip";
    };
    EventGuest: {
      id: string;
      name: string;
      avatarUrl: string | null;
      aboutMe: string | null;
      authProtected: boolean;
      profileVersion: number;
    };
    FeedMessage:
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "event.changed";
          event: components["schemas"]["Event"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "event.deleted";
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "day.created";
          day: {
            /** Format: date-time */
            start: string;
            /** Format: date-time */
            end: string;
            /**
             * Format: date-time
             * @description When sessions may start
             */
            startBookings: string;
            /**
             * Format: date-time
             * @description When sessions must end
             */
            endBookings: string;
            id: string;
            eventId: string;
            version: number;
          };
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "day.changed";
          day: {
            /** Format: date-time */
            start: string;
            /** Format: date-time */
            end: string;
            /**
             * Format: date-time
             * @description When sessions may start
             */
            startBookings: string;
            /**
             * Format: date-time
             * @description When sessions must end
             */
            endBookings: string;
            id: string;
            eventId: string;
            version: number;
          };
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "day.deleted";
          dayId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "moment.changed";
          moment: {
            id: string;
            dayId: string;
            title: string;
            description: string;
            /** Format: date-time */
            start: string;
            /** Format: date-time */
            end: string;
          };
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "moment.deleted";
          momentId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "location.changed";
          location: components["schemas"]["SnapshotLocation"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "location.removed";
          locationId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "unavailability.added";
          period: components["schemas"]["Unavailability"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "unavailability.removed";
          periodId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "guest.changed";
          guest: components["schemas"]["SnapshotGuest"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "guest.removed";
          guestId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "label.changed";
          label: {
            name: string;
            /** @default  */
            description: string;
            /** @enum {string} */
            color:
              | "slate"
              | "red"
              | "orange"
              | "amber"
              | "green"
              | "teal"
              | "blue"
              | "violet";
            id: string;
            eventId: string;
            /** @description Guests of the event wearing it */
            guestIds: string[];
          };
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "label.deleted";
          labelId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "meetingPoint.changed";
          meetingPoint: {
            id: string;
            eventId: string;
            name: string;
            description: string;
            sortIndex: number;
            version: number;
          };
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "meetingPoint.removed";
          meetingPointId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "meeting.changed";
          meeting: {
            id: string;
            eventId: string;
            requesterId: string;
            recipientId: string;
            /** Format: date-time */
            slotStart: string;
            /** Format: date-time */
            slotEnd: string;
            meetingPoint: string;
            message: string;
            cancelNote: string;
            /** @enum {string} */
            status: "pending" | "accepted" | "declined" | "canceled";
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            respondedAt: string | null;
          };
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "meeting.deleted";
          meetingId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "availability.changed";
          slotStarts: string[];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "proposal.created";
          proposal: components["schemas"]["SnapshotProposal"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "proposal.changed";
          proposal: components["schemas"]["SnapshotProposal"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "proposal.deleted";
          proposalId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "session.created";
          session: components["schemas"]["SnapshotSession"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "session.changed";
          session: components["schemas"]["SnapshotSession"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "session.deleted";
          sessionId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "session.attendanceChanged";
          sessionId: string;
          numRsvps: number;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "rsvp.added";
          rsvp: components["schemas"]["Rsvp"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "rsvp.removed";
          sessionId: string;
          guestId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "mark.set";
          mark: components["schemas"]["SessionMark"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "mark.cleared";
          sessionId: string;
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "vote.cast";
          vote: components["schemas"]["OwnVote"];
        }
      | {
          seq: number;
          /** @description The Idempotency-Key of your own request that made it */
          commandKey: string | null;
          /** @enum {string} */
          type: "vote.withdrawn";
          proposalId: string;
        };
    Location: {
      id: string;
      name: string;
      description: string;
      areaDescription: string | null;
      capacity: number;
      color: string;
      /** @description false hides it from attendees' booking */
      bookable: boolean;
      imageUrl: string;
      sortIndex: number;
      eventIds: string[];
      /** @description How many sessions use it; only in GET /admin/locations */
      sessionCount?: number;
      /** @description Goes up with every change, its events and place included */
      version: number;
    };
    AdminGuest: {
      id: string;
      name: string;
      email: string | null;
      username: string | null;
      authProtected: boolean;
      siteAdmin: boolean;
      hasPassword: boolean;
      eventIds: string[];
      version: number;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type $defs = Record<string, never>;
export type operations = Record<string, never>;
