// Binding types for the demo edge helper.
// After changing wrangler.jsonc, regenerate with: npx wrangler types
declare namespace Cloudflare {
  interface Env {
    SUBMIT_LIMITER: RateLimit;
  }
}

interface Env extends Cloudflare.Env {}
