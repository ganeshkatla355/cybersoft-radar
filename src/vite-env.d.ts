/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Entra ID app client id — when set, MSAL login is offered. */
  readonly VITE_MSAL_CLIENT_ID?: string
  /** Entra tenant id. */
  readonly VITE_MSAL_TENANT_ID?: string
  /** Set to "false" to disable MSW and hit the real BFF (Phase 2). */
  readonly VITE_ENABLE_MOCKS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
