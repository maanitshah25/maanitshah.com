# maanitshah.com

My personal portfolio: who I am, what I'm building, and how to reach me. Live at [maanitshah.vercel.app](https://maanitshah.vercel.app).

It works on phones, tablets and laptops, in light and dark mode.

## What's on it

- **Projects:** Straw, ASAI, Signal, StudySpace, FOMO and Aggie Marketplace. All but Aggie Marketplace have a "Try it" button that opens a small playable demo right on the card. Any people, events or readings in them are made up.
- **Caesar:** a chat assistant that answers questions about me. It only knows the public facts in [`lib/caesar-profile.ts`](lib/caesar-profile.ts).
- **About, experience and achievements:** my background, roles and certificates.
- **Resume:** a preview at `/resume`, with the PDF to download.

## Built with

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS
- Groq for Caesar's replies
- Vercel for hosting, analytics and speed insights

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

Everything except Caesar works without any setup. To turn Caesar on, copy `.env.example` to `.env.local`, add your own `GROQ_API_KEY`, and restart the server. [`docs/caesar.md`](docs/caesar.md) has the details.

## Checks

```bash
npm run lint
npm test
npm run build
```

## Where things are

| Folder | What's in it |
| --- | --- |
| `app/` | Pages, global styles and Caesar's API route |
| `components/` | Page sections, with the project demos in `components/demos/` |
| `lib/` | Demo logic, Caesar's facts and voice, and tests |
| `public/` | Images and the resume PDF |
| `scripts/` | The script that makes the resume preview image |

## Say hi

Suggestions are always welcome. Find me on [LinkedIn](https://www.linkedin.com/in/maanit-shah) or email me at [maanithshah1@gmail.com](mailto:maanithshah1@gmail.com).
