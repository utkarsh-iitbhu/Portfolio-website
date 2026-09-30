# lordsahu.vercel.app

Portfolio of Utkarsh Kumar Sahu, AI & backend engineer. Built with Next.js 16, React 19 and Tailwind CSS 4, with a chat assistant that answers questions about the work on the site.

## Run it locally

Needs Node.js 22 or newer (`.nvmrc` pins 24, so `nvm use` picks it up).

```bash
npm install
cp .env.example .env.local   # add AI_GATEWAY_API_KEY or OPENAI_API_KEY to try the assistant
npm run dev
```

`npm run build`, `npm run lint` and `npm run typecheck` should all pass before you push.

## Editing content

Everything on the site lives in `src/content/`. Edit these files, not the components.

| File            | What it holds                                                                            |
| --------------- | ---------------------------------------------------------------------------------------- |
| `profile.ts`    | Name, headline, About paragraphs, links, and `availability` (shown in the hero when set) |
| `projects.ts`   | Every project. `featured: 1…5` puts it in "Selected work" in that order                  |
| `experience.ts` | Jobs, newest first                                                                       |
| `about.ts`      | Education, talks and roles, skills                                                       |
| `faq.ts`        | Fixed answers for the assistant (availability, notice period and so on)                  |

Each project has a `slug`, which is also its URL (`/work/<slug>`). The `flow` field draws the architecture diagram: a string is one box, and an array is a group of boxes that run in parallel.

Replace `public/resume.pdf` with the current resume whenever it changes.

## The assistant

`src/app/api/chat/route.ts` streams answers from the Vercel AI Gateway, or from OpenAI directly. The model is given only the text built from `src/content/` (see `src/lib/knowledge.ts`), so updating content updates what it knows.

- **Credentials,** checked in this order:
  1. `AI_GATEWAY_API_KEY`: an AI Gateway key. Uses `CHAT_MODEL`, default `anthropic/claude-haiku-4.5`.
  2. `OPENAI_API_KEY`: an OpenAI key. Uses `OPENAI_CHAT_MODEL`, default `gpt-4.1-mini`.
  3. Neither, on Vercel: the AI Gateway with the project's OIDC token, which needs no key but draws on the team's AI Gateway credits.
- **Limits:** 20 questions per visitor every 10 minutes and 400 per hour per server instance (`src/lib/rate-limit.ts`). Only this site's origin can call the endpoint, and long messages and histories are trimmed.
- **Cost:** each question sends about 9k tokens of site content plus the conversation.

If the assistant replies "isn't set up yet", no credential worked: add one of the keys above in Vercel's environment variables and redeploy. The rest of the site works either way.

## Structure

```
src/
  app/            routes, metadata, social images, /api/chat
  components/     page sections, chat panel, command palette (⌘K)
  content/        all site content (edit here)
  lib/            assistant prompt, rate limiting, site URL
```

Fonts are Archivo (variable width) and Fragment Mono, self-hosted from `src/app/fonts` under the SIL Open Font License.
