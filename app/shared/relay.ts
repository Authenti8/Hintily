/**
 * Where the desktop app sends its requests. The relay holds the real provider
 * keys; the app only carries this URL and a shared app token.
 *
 * Override with HINTILY_RELAY_URL (IGPT_RELAY_URL remains a development alias).
 * The token is not a secret in the cryptographic sense (it ships inside the
 * app); it exists so random internet traffic cannot use the relay, and so it
 * can be rotated together with a new build if abused.
 */
export const RELAY_URL = "http://127.0.0.1:8090"
export const APP_TOKEN = "hintily-desktop-v1"

export function relayHttpUrl(base?: string): string {
  return (base || RELAY_URL).replace(/\/+$/, "")
}

export function relayWsUrl(base?: string): string {
  return relayHttpUrl(base).replace(/^http/, "ws")
}
