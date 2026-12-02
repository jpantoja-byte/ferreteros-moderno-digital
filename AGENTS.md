<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Public legal notices live in dedicated routes linked from the site footer and relevant data-entry forms, so customers can review terms before sharing personal data.
- Downloaded product photographs use Lovable asset pointers and retain source references; only verified matching product families replace catalog images, without changing prices or imported catalog data.
- Static SPA build (spa + prerender in vite.config.ts) for IONOS shared hosting; public/.htaccess falls back to _shell.html. Why: client asked to host static files on IONOS.
- Public data (catalog) is read from the browser with the Supabase client, never server functions. Why: static hosting has no server.
- Admin users page lists accounts via RPC listar_usuarios_admin (has_role check) and sends reset emails; no account creation/deletion. Why: static hosting cannot hold privileged keys.
- SPA shell uses maskPath "/?spa-shell" and "/" is listed in pages; router trailingSlash is "preserve". Why: maskPath "/" made the shell replace index.html, and trailing-slash redirects looped during prerender.
- Keep contact details and business hours in src/lib/contacto-empresa.ts and derive page text, contact links and map location from it. Why: one edit must update all public contact references without duplicate values.
