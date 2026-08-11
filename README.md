# Building Vietnam

Next.js project initialized with clean architecture, separating UI / interfaces / utils / skill docs.

## Folder structure

```
app/                  # route, layout, page (Next.js App Router)
components/
  form/               # input, select, form field...
  common/             # button, badge, modal... (shared)
  layout/             # header, footer...
src/                  # feature views, imported into app/ for rendering
interfaces/
  common/             # shared ambient interfaces
  components/         # ambient interfaces mirroring components/
  src/                # ambient interfaces mirroring src/
utils/
  contract/           # system API route declarations
  plugin/             # axios config, third-party setup
  style/              # shared css tokens & styles
skill/                # convention, pattern, and architecture docs
```

See [`skill/architecture.md`](skill/architecture.md) and [`skill/coding-convention.md`](skill/coding-convention.md) for full conventions.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Import alias

Alias `@/*` points to the project root:

```ts
import { Button } from "@/components/common/Button";
import { HomeView } from "@/src/home/HomeView";
import { API_ROUTES } from "@/utils/contract/routes";
import { axiosInstance } from "@/utils/plugin/axios";
```

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Axios (HTTP client)
- Framer Motion (animation)
- Lucide React (icons)

## Scripts

```bash
npm run dev     # run dev server
npm run build   # production build
npm run start   # run production build
npm run lint    # eslint
```
