# Website Quoc Bao Machinery

The website of Quoc Bao Machinery, a company that sells and rents sludge dewatering and wastewater treatment machines (screw presses, belt filter presses, flotation units, screens, reactors).

One Next.js app serves both parts:

- **Public website** in Vietnamese and English: product categories, product pages, news, projects and a quote request form.
- **Admin** for the company's staff: manage products and articles, and handle customer rent/buy requests.

## Stack

| Concern   | Choice                                                         |
| --------- | -------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components), React 19 |
| Styling   | Tailwind CSS v4, shadcn/ui, lucide-react icons                 |
| Forms     | react-hook-form + zod                                          |
| Database  | PostgreSQL + Prisma 7                                          |
| Tooling   | pnpm, TypeScript, ESLint, Prettier                             |

## Requirements

- Node.js 24
- pnpm 12
- PostgreSQL 18, or Docker to run it locally

## Getting started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create your local environment file and fill in the values (each one is explained in `.env.example`):

   ```bash
   cp .env.example .env.local
   ```

3. Start a local database (skip this if PostgreSQL is already installed and `DATABASE_URL` points to it):

   ```bash
   docker compose up -d
   ```

4. Create the tables:

   ```bash
   pnpm db:migrate
   ```

5. Start the development server and open http://localhost:3000:

   ```bash
   pnpm dev
   ```

## Scripts

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `pnpm dev`        | Development server                                              |
| `pnpm build`      | Production build                                                |
| `pnpm start`      | Run the production build                                        |
| `pnpm lint`       | Lint                                                            |
| `pnpm typecheck`  | Type check                                                      |
| `pnpm format`     | Format all files                                                |
| `pnpm db:migrate` | Apply migrations locally (and create one after a schema change) |
| `pnpm db:deploy`  | Apply migrations in production / CI, before `pnpm start`        |
| `pnpm db:reset`   | Drop the local database and rebuild it from the migrations      |
| `pnpm db:studio`  | Browse the data in the browser                                  |

## Project structure

```
prisma/
├─ schema.prisma          # database tables
└─ migrations/            # database changes, applied in order
docker-compose.yml        # local PostgreSQL
src/
├─ app/                   # pages and routes
│  ├─ (site)/             # public website (header, footer, contact buttons)
│  │  ├─ page.tsx         # homepage
│  │  └─ san-pham/        # product category pages
│  ├─ admin/              # Admin pages
│  └─ api/                # API routes (health check)
├─ components/
│  ├─ ui/                 # base components from shadcn/ui
│  ├─ layout/             # header, navigation, footer, floating contact
│  ├─ home/               # homepage sections
│  ├─ shared/             # pieces used on several pages (product card, headings)
│  └─ seo/                # breadcrumbs, structured data
├─ features/              # one folder per database table: products, articles,
│  │                      # customer-requests, users, audit-logs
│  └─ <table>/            # each folder has these files:
│     ├─ schema.ts        # validation rules and types
│     ├─ queries.ts       # reading data
│     ├─ mutations.ts     # saving data
│     ├─ actions.ts       # what Admin forms call (not in audit-logs: only the server writes it)
│     ├─ mappers.ts       # turning database rows into page data
│     └─ categories.ts    # products and articles only: the fixed category list
├─ config/                # company information, menus
├─ lib/                   # shared code: database, sign-in, SEO, file storage, email
└─ types/                 # shared types
```

## Working on the project

- **Languages.** Vietnamese is required for every product and article; English is optional. Content without an English version has no English page.
- **Changing the database.** Edit `prisma/schema.prisma`, then run `pnpm db:migrate`. Commit the migration, and never edit a migration that has already been applied anywhere.
- **Product categories** (the 7 machine types) and **article categories** (event, product, project) are fixed lists in the code, not database tables. Rename them there.
- **Admin access.** Sign-in is not built yet, so every Admin action is refused for now.
- **Search engines** may index the site only when `NEXT_PUBLIC_APP_ENV=production`.

## Brand colours

Defined in `src/app/globals.css`:

| Colour              | Used for                               |
| ------------------- | -------------------------------------- |
| Green #15803d       | Navigation bar, buttons, prices, links |
| Dark green #0f3d22  | Headings, table headers, dark sections |
| Light green #eef6ef | Top bar, alternate sections, footer    |
| Blue #0068ff        | Zalo button                            |

## To do

- [ ] Admin sign-in
- [ ] Image and video uploads
- [ ] Connect the public pages to the database (products, articles, projects) and add them to the sitemap
- [ ] Replace the placeholder company details, logo and photos
- [ ] Product, article and FAQ structured data on the detail pages
- [ ] Analytics events (quote submitted, call, Zalo, catalog download)
