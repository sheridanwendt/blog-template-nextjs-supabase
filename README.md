# Advantage Labs - Next.js

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project Structure

The project follows a standard Next.js App Router structure:

-   `app/`: Contains all the routes, pages, and layouts.
    -   `app/layout.tsx`: The root layout for the entire application.
    -   `app/page.tsx`: The homepage of the application.
    -   `app/(public)/`: Contains all the public-facing pages.
    -   `app/api/`: Contains all the API routes.
-   `components/`: Contains all the React components used in the application.
-   `lib/`: Contains utility functions and Supabase client/server initializations.
-   `server/`: Contains server-side logic for fetching data (e.g., from Supabase).
-   `public/`: Contains all the static assets like images and fonts.
-   `supabase/`: Contains Supabase-related configurations, migrations and functions.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Rendering

This project uses a combination of rendering strategies provided by Next.js:

-   **Static Site Generation (SSG):** Most of the marketing and blog pages are statically generated at build time for best performance and SEO. This is achieved using `generateStaticParams` in the dynamic pages (e.g., `app/(public)/blog/[slug]/page.tsx`).
-   **Server-Side Rendering (SSR):** Some pages might be server-rendered if they have dynamic data that changes on every request.
-   **Incremental Static Regeneration (ISR):** Not currently implemented, but can be enabled to re-generate static pages at a certain interval.

The `getBlogArticles` and `getAgentBySlug` functions in the `server/` directory are used to fetch data from Supabase at build time or on the server.

## Deployment on Vercel

This site is deployed on [Vercel](https://vercel.com/). The deployment is automatically triggered on every push to the `main` branch.

To deploy your own version of this project, you can use the Vercel platform:

1.  **Fork the repository.**
2.  **Create a new project on Vercel** and connect it to your forked repository.
3.  **Set up Environment Variables:** You will need to set up the following environment variables in your Vercel project settings:
    -   `NEXT_PUBLIC_SUPABASE_URL`: The URL of your Supabase project.
    -   `NEXT_PUBLIC_SUPABASE_ANON_KEY`: The anonymous key of your Supabase project.
4.  **Deploy:** Vercel will automatically build and deploy your project.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.