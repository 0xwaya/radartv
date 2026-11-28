# RadarTV: review of the live sites and two integration options

Audit date: 2026-11-28. Method: HTTP fetches of `deibisromero.com` and `elradartv.cl` (all pages in nav and sitemaps), plus HEAD or GET checks on every outbound link and stream. Facebook, Instagram and Play Store results need a manual browser check because those hosts block or rate-limit scripts.

## 1. What exists today

| | `deibisromero.com` | `elradartv.cl` | This repo (`radartv`) |
|---|---|---|---|
| Stack | Incomedia WebSite X5 Pro, PHP 8.1, LiteSpeed | Same project, cloned | Next.js 15 App Router, TypeScript |
| Hosting | `185.73.9.4` | `185.73.9.4` (same server) | Vercel (`radartv.vercel.app`) |
| Role | Personal brand and radio | Station / TV | Unified brand portal |
| Pages | Inicio, El Radar, Quien soy, Redes, Sonidos, Contacto | Inicio, Quien soy, Redes, Sonidos, Contacto, plus orphan `pagina-8.html` | `/`, `/deibisromero`, `/elradartv`, `/epk`, `/go/instagram` |
| Live radio | usastreams iframe wrapping `stream.ipstream.cl/8008/stream`, labelled "Radio FM TOP40" with a stock cover | Link out to `deibisromero.com` | Global audio player, same stream |
| Live TV | None on home. "El Radar" page has no visible content | tvstream.cl player (`sid=76`, `xzfsepkbtx`). `pagina-8.html` "El Radar Tv en Directo" is not in the menu | HLS station signal plus Minuto en la Noticia embed, click-to-play |
| Socials | Facebook, Instagram, X, YouTube | Same four | Adds TikTok, Twitch, second Instagram, WhatsApp |
| SEO | Description "Locutor Venezolano", `og:title` "INICIO", no canonical, no structured data | Same | Per-route metadata, JSON-LD, sitemap, robots |
| Requires JS to render | Yes | Yes | No (SSR) |

### Findings from the comparison

1. **Two near-identical sites.** Same biography, nav, footer, author tag and server. `elradartv.cl` still says "Copyright deibisromero.com" (and "2024" on the El Radar page). With no canonical tags, the two domains compete with each other in search.
2. **Live links are split across the two sites.** Radio lives on `.com`, TV lives on `.cl`, and each site links to the other for the part it lacks. A visitor never sees TV and radio together, which is what the portal does.
3. **Orphan and empty pages.** `elradartv.cl/pagina-8.html` (the live TV page) is only in the sitemap. `deibisromero.com/el-radar.php` has no content and is missing from that site's sitemap.
4. **Social coverage gap.** Legacy sites omit Twitch (`@elradartv`), TikTok, `@elradar_oficial` and WhatsApp. The only social proof is an embedded X timeline from `twitter.com` (old domain).
5. **Thin metadata.** Sitemaps list only 5 URLs (`.com`) and 6 URLs (`.cl`), last modified 2026-09-29 and 2026-11-09. Neither site sets per-page descriptions.

## 2. Link health

| Link | Where used | Result |
|---|---|---|
| `https://stream.ipstream.cl/8008/stream` | Both repo and legacy radio | 200, `audio/mpeg`, Shoutcast. `icy-name` is "AutoDJ Stream", so station metadata is generic |
| `https://video.ipstream.cl:3459/hybrid/play.m3u8` | Repo station TV | 200, live playlist updating |
| `https://panel.tvstream.cl:2020/VideoPlayer/xzfsepkbtx` | `elradartv.cl` home, repo Minuto | 200 |
| `https://cp.usastreams.com/pr2g/APPlayerRadioHTML5.aspx` | `deibisromero.com` home | 200 |
| YouTube `@deibisromerolocutor` | Both legacy, repo | 200 |
| Instagram `deibisromero` | Both legacy, repo | 200 |
| X `deibisromero` | Both legacy (as `twitter.com`), repo | 200 |
| Twitch `elradartv` | Repo only | 200 |
| Facebook `deibis.romero.3` | Both legacy, repo | 400 to a script. Probably bot blocking, verify in a browser |
| Instagram `elradar_oficial` | Repo only | 429 (rate limited, unverified) |
| Play Store `deibisromero.lorini` | Legacy "Quien soy", repo `appLinks` | **404** |
| Play Store `app.wikiplayapp` | Legacy "Quien soy", repo `appLinks` | **404** |
| 5 YouTube voice clips in repo `clipTracks` | Repo | All resolve (oEmbed 200) |
| `deibisromero.com`, `www.deibisromero.com`, `elradartv.cl`, `www.elradartv.cl` | n/a | All 200, no redirect between www and apex |

Action regardless of option: confirm in a browser whether the two Play Store apps were removed. If so, drop them from `appLinks` in `src/content/site.ts` and from the legacy "Quien soy" pages.

## 3. Open questions that decide the option

1. Who controls DNS and the hosting account for `185.73.9.4`, and who holds the WebSite X5 project file? Option A needs the project file or hosting access. Option B needs DNS.
2. Is `elradartv.cl` meant to be the TV brand and `deibisromero.com` the personal brand, or should one be primary?
3. Does Deibis want the current WebSite X5 look kept, or is a new look acceptable?

---

## Option A: Integrate with his existing sites (keep his branding)

Keep both WebSite X5 sites live and unchanged in look. Make the portal the shared "live hub" that they point to, and fix the inconsistencies.

**Scope**

1. **Link the sites to the portal.** Add a "En vivo" button to both menus pointing to the portal's `/elradartv` page. Replace `pagina-8.html` and the usastreams iframe with an embed or link to the portal player (or keep them, but use the same stream URLs).
2. **Unify the source of truth for streams.** Keep radio, HLS and Minuto URLs in `src/content/site.ts` and `.env`. Document the same three URLs for the legacy admin so a stream change is made once.
3. **Fix legacy content (in WebSite X5):**
   - Set page titles and meta descriptions per page. Use "Locutor y presentador en Chile" instead of "Locutor Venezolano".
   - Add `<link rel="canonical">` so `elradartv.cl` is canonical for TV and `deibisromero.com` for the profile.
   - Correct the copyright text on `elradartv.cl`.
   - Add Twitch, TikTok, WhatsApp and `@elradar_oficial` to the social menus.
   - Change `twitter.com` links to `x.com`.
   - Remove or fill `el-radar.php`.
   - Fix or remove the two Play Store links.
4. **Portal side.** Set `NEXT_PUBLIC_SITE_URL` to the real domain it will use (for example `en-vivo.deibisromero.com` or `radartv.deibisromero.com`). Update `officialSites` to the final canonical hosts. Add shinystat or equivalent analytics.
5. **Brand follow-up.** Pull the colors and logo from the legacy sites into the portal theme, so the portal reads as a continuation of his brand rather than a separate WayaLabs product.

**Effort and risk.** Low. Mostly content edits in WebSite X5 plus config in this repo. No DNS cutover. Existing URLs and rankings stay intact.

**Trade-offs.** Two separate legacy codebases remain, still JS-dependent and hard to keep in sync. Duplicate bio content stays on two domains. Depends on access to the WebSite X5 project.

**Done when.** Both legacy menus link to the portal live page, canonicals are set, social lists match, Play Store links are resolved, and the portal uses a custom subdomain.

---

## Option B: Upgrade to our integrated branding (replace the legacy sites)

Make the Next.js portal the single site for both domains and retire the WebSite X5 pages behind redirects.

**Scope**

1. **Domains.** Pick a canonical (recommended: `deibisromero.com` for the whole portal) and set `elradartv.cl` to 301 to `/elradartv`. Add the domains in Vercel, update `siteUrl`, canonical tags, sitemap and `remotePatterns`.
2. **URL map and redirects** (add to `next.config.ts`):

   | Legacy URL | New URL |
   |---|---|
   | `/index.php` | `/` |
   | `/quien-soy.html` | `/deibisromero` |
   | `/redes-sociales.html` | `/deibisromero#redes` |
   | `/sonidos.html` | `/deibisromero#sonidos` |
   | `/contacto.html` | `/deibisromero#contacto` (or `/epk`) |
   | `/el-radar.php`, `/pagina-8.html` | `/elradartv` |
   | `elradartv.cl/*` | `deibisromero.com/elradartv` |

3. **Content gaps to port.** The portal already has the bio, clips, socials, services and EPK. Still needed: a contact form or direct contact block equivalent to the legacy `/contacto.html`, the full Sonidos gallery (legacy renders about 135 YouTube IDs, the portal curates 5), and the tweet timeline if wanted (replace with a link or an X embed).
4. **Branding.** Keep one visual identity. Reconcile the WayaLabs signature in the footer with Deibis's own brand so it reads as his site, with "built by" as a small credit.
5. **Cutover.** Deploy on a preview domain, run the link checklist below, switch DNS during a low-traffic window, keep the old hosting live for 30 days as a rollback, then request re-indexing in Search Console.
6. **Hardening.** Health check for the three streams (alert if radio, HLS or Minuto fails), analytics, fix the Play Store links, and a monthly link-audit script based on section 2.

**Effort and risk.** Medium. Most pages exist already. The work is redirects, domain and DNS, the contact form, the Sonidos gallery, and cutover. Risks: SEO loss if redirects are missed, and a streaming failure on the new host that the legacy site would not have had. Mitigation: preview testing and the rollback window.

**Trade-offs.** Requires DNS control and a decision on the canonical domain. The old pages disappear, so Deibis loses the ability to edit in WebSite X5 and needs a way to edit content (today: `src/content/site.ts`, or a CMS later).

**Done when.** Both domains serve the portal, every legacy URL redirects with a 301, the sitemap and canonicals use the final domain, and stream health checks are green.

---

## Recommendation

Do the shared clean-up from Option A first (Play Store links, canonicals, social lists, copyright text, shared stream URLs). It is reversible and does not wait on DNS access. If Deibis agrees to a new look and we get DNS control, move to Option B: the portal already covers most of the pages, and merging the two domains removes the duplicate-content problem for good.

If Deibis wants to keep his own branding rather than ours, choose Option A and add the brand-follow-up step (item 5) so the portal inherits his palette and logo.
