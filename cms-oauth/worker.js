/**
 * Cloudflare Worker — GitHub OAuth proxy for Decap CMS.
 * Live: https://webologyx-decap-oauth.jatingupta2306.workers.dev
 */

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function htmlPage(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 3rem auto; padding: 0 1rem; color: #16325c; }
    code { background: #e8f1fc; padding: 0.1rem 0.35rem; border-radius: 0.25rem; }
    .ok { color: #0f7b3a; }
    .err { color: #b42318; }
  </style>
</head>
<body>
${body}
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname === "/auth") {
      if (!env.GITHUB_CLIENT_ID) {
        return new Response(
          htmlPage(
            "OAuth not configured",
            "<h1 class='err'>Missing GITHUB_CLIENT_ID</h1><p>Run <code>npx wrangler secret put GITHUB_CLIENT_ID</code></p>"
          ),
          { status: 500, headers: { "Content-Type": "text/html;charset=UTF-8", ...corsHeaders } }
        );
      }

      const redirectUri = `${url.origin}/callback`;
      const authorize = new URL("https://github.com/login/oauth/authorize");
      authorize.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
      authorize.searchParams.set("redirect_uri", redirectUri);
      authorize.searchParams.set("scope", "repo user");
      authorize.searchParams.set("state", "github");
      return Response.redirect(authorize.toString(), 302);
    }

    if (url.pathname === "/callback") {
      const code = url.searchParams.get("code");
      if (!code) {
        return new Response(
          htmlPage("Missing code", "<h1 class='err'>Missing OAuth code</h1><p>Close this window and try Login with GitHub again.</p>"),
          { status: 400, headers: { "Content-Type": "text/html;charset=UTF-8", ...corsHeaders } }
        );
      }

      if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
        return new Response(
          htmlPage(
            "OAuth not configured",
            "<h1 class='err'>Worker secrets missing</h1><p>Set <code>GITHUB_CLIENT_ID</code> and <code>GITHUB_CLIENT_SECRET</code> with wrangler.</p>"
          ),
          { status: 500, headers: { "Content-Type": "text/html;charset=UTF-8", ...corsHeaders } }
        );
      }

      const redirectUri = `${url.origin}/callback`;
      const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: redirectUri,
        }),
      });

      const tokenJson = await tokenRes.json();

      if (!tokenJson.access_token) {
        const detail =
          tokenJson.error_description ||
          tokenJson.error ||
          JSON.stringify(tokenJson);
        return new Response(
          htmlPage(
            "GitHub login failed",
            `<h1 class="err">Could not get access token</h1><p>${detail}</p><p>Check Client ID/Secret secrets, then close this window and try again.</p>`
          ),
          { status: 400, headers: { "Content-Type": "text/html;charset=UTF-8", ...corsHeaders } }
        );
      }

      const content = {
        token: tokenJson.access_token,
        provider: "github",
      };
      const payload = JSON.stringify(content);

      const body = `
        <h1 class="ok">Login successful</h1>
        <p>You can close this window and return to the admin.</p>
        <script>
          (function () {
            var msg = 'authorization:github:success:${payload.replace(/</g, "\\u003c")}';
            function receiveMessage(e) {
              if (e.data === 'authorizing:github' || (typeof e.data === 'string' && e.data.indexOf('authorizing:github') === 0)) {
                window.opener && window.opener.postMessage(msg, e.origin);
                window.removeEventListener('message', receiveMessage, false);
                setTimeout(function () { window.close(); }, 500);
              }
            }
            window.addEventListener('message', receiveMessage, false);
            if (window.opener) {
              window.opener.postMessage('authorizing:github', '*');
              // Fallback for clients that don't echo authorizing message
              setTimeout(function () {
                try { window.opener.postMessage(msg, '*'); } catch (e) {}
                setTimeout(function () { window.close(); }, 400);
              }, 800);
            } else {
              document.body.innerHTML += '<p class="err">No opener window. Close this tab, keep /admin open, and click Login with GitHub again (popup).</p>';
            }
          })();
        </script>
      `;

      return new Response(htmlPage("Authorization Success", body), {
        headers: {
          "Content-Type": "text/html;charset=UTF-8",
          ...corsHeaders,
        },
      });
    }

    return new Response(
      htmlPage(
        "Webologyx OAuth",
        "<h1>Webologyx Decap OAuth proxy</h1><p>Worker is running. Use Blog Admin → Login with GitHub.</p>"
      ),
      { headers: { "Content-Type": "text/html;charset=UTF-8", ...corsHeaders } }
    );
  },
};
