# SEO launch kit — off-site setup that only a human can do

The site already ships: localized metadata, hreflang, JSON-LD, sitemap, an AI-crawler policy,
`llms.txt` and `llms-full.txt`. Ranking for the brand name and for non-brand queries now depends
on **third-party corroboration**. This file is the copy to paste, not a to-do list to reinvent.

Use the canonical wording from [`lib/seo/ai-facts.ts`](../lib/seo/ai-facts.ts) everywhere. If the
description differs between profiles, search engines and assistants treat them as different
entities.

---

## 1. Google Business Profile (Casablanca)

- **Business name:** Anselio
- **Category:** Software company (secondary: Internet marketing service, Customer service)
- **Website:** https://anselio.com
- **Address:** Casablanca, Maroc (use the real registered address; do not invent one)
- **Service area:** Morocco
- **Description (750 chars max):** reuse `ANSELIO_FACTS.summary` and `ANSELIO_FACTS.description`
- **Products:** add one product per plan with the MAD price from `lib/billing/plan-features.ts`
- **Posts:** publish a launch post and one use-case post per month, linking to `/solutions/*`

## 2. LinkedIn company page

The page exists at `https://www.linkedin.com/company/anselio` and is the only profile currently in
`sameAs`. Complete it:

- Tagline: `AI customer service for Moroccan businesses`
- About: `ANSELIO_FACTS.description`
- Website, industry, company size, headquarters (Casablanca, MA), founded year
- Logo at 300×300 and cover image
- Custom button: `Visit website`
- First post: the launch announcement, linking to the home page with `?utm_source=linkedin`

## 3. Directory and review profiles

Create these in order. Use the same name, URL, description, logo and category.

| Site | Category to choose | Notes |
|---|---|---|
| Crunchbase | Artificial Intelligence, SaaS | Add founders, HQ, website, short description |
| G2 | AI Customer Service / Chatbot | Needs 1–2 reviews to be listed visibly |
| Capterra / GetApp / Software Advice | Customer Service, Chatbot | Same parent company (Gartner Digital Markets) |
| Product Hunt | AI, Customer Support | Launch on a Tuesday–Thursday; prepare 5 screenshots |
| AlternativeTo | CRM / Customer support | List as an alternative to Intercom and Crisp |
| SaaSHub | Customer support | Free listing |
| Startup Morocco / Maroc Numeric directories | SaaS | Local-language description |
| Wikidata | Software company | Statements: instance of (business), country (Morocco), official website, industry (SaaS) |

## 4. Product listings (the strongest links)

- **WordPress.org** — submit `integrations/wordpress-plugin/anselio` after `npm run build:wordpress-plugin`.
  The readme already carries `Plugin URI` and `Author URI` = anselio.com. This is a dofollow link
  from a high-authority domain and a distribution channel.
- **Shopify App Store** — submit the `shopify/` extension. Listing copy:
  - Name: `Anselio AI Support`
  - Tagline: `AI customer service in Darija for your Shopify store`
  - Description: reuse `ANSELIO_FACTS.summary`, then list order lookups, returns policy answers and
    WhatsApp handoff. The listing links back to anselio.com and brings merchant traffic.

## 5. Review request (send after a successful onboarding)

> Bonjour {name},
> Merci d'utiliser Anselio. Si le produit vous fait gagner du temps, une courte review sur G2 nous
> aide beaucoup : {G2 link}
> Ce qui aide le plus, ce sont les détails concrets — par exemple « nos questions WhatsApp en
> Darija sont traitées en quelques secondes » plutôt que « bon produit ». Merci !

Do not write reviews for customers. Do not offer incentives for positive reviews.

## 6. Listicle and press pitch

Subject: `Anselio — AI customer service in Darija for Moroccan SMEs`

> Bonjour {editor},
> Je vous propose Anselio pour votre article « {article title} ».
> En une phrase : Anselio est une plateforme de service client IA pour les entreprises marocaines
> qui répond en Darija, arabe, français et anglais sur le chat, l'e-mail, WhatsApp et les numéros
> marocains (+212), avec transfert vers un humain et facturation en MAD.
> Faits vérifiables : plans publiés en MAD, numéro +212 avec 300 minutes vocales incluses sur Pro,
> conformité loi 09-08, aucune donnée client utilisée pour entraîner des modèles publics.
> Kit de presse et captures : https://anselio.com/llms-full.txt
> Disponible pour une démo de 15 minutes cette semaine.

Pitch 10–15 outlets, not 200. The format that gets quoted by assistants is the round-up, so the
goal is inclusion in existing listicles, not a press release.

## 7. Handle collisions to fix

The bare name is taken on several networks by unrelated people:

- `github.com/ANSELIO` is a personal account, not the company.
- `facebook.com/anselio` resolves to a personal profile.
- Instagram `anselio` and variants are used by individuals.

Claim `anselio-ai` (or another consistent suffix) on GitHub, X, Instagram and Facebook, and use
**Anselio AI** as the display name. Add each real URL to `ANSELIO_FACTS.sameAs` as it is created.

## 8. What not to do

- No paid "500 backlinks" packages, PBNs or link exchanges. On a new domain they cause more damage
  than the ranking they promise.
- No invented reviews, ratings or `AggregateRating` markup until real reviews exist.
- No doorway pages per city with near-identical text. The seven `/solutions/*` pages are the
  legitimate version of that play.
- Do not change the one-line summary between profiles.

## 9. Measurement

- Google Search Console is verified. Check **Pages** weekly until every public URL is indexed.
- Submit `https://anselio.com/sitemap.xml` in Bing Webmaster Tools, then run `npm run indexnow`
  after each production deploy.
- In GA4, create the "AI Assistants" channel group listed in `docs/ai-visibility.md`.
- Track the brand query monthly: `anselio`, `anselio ai`, `anselio maroc`.
