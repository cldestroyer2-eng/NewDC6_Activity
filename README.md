This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# DC6_Activity
# DC6_Activity

## Quick Answers

1. **Why do we `await params` in Next.js 16?** `params` is a promise, so awaiting it gives us the route values (such as a slug) when they are ready.
2. **When do `loading.tsx` and `error.tsx` show?** `loading.tsx` shows while a route segment's content is loading. `error.tsx` shows if rendering that segment or its children throws an error.
3. **Why must `error.tsx` start with `"use client"`?** It is a React error boundary, and Next.js requires error boundaries to run as Client Components.

## Server and Client Components

1. **Which of your files are Client Components, and why?** `app/projects/project-search.tsx` is a Client Component because it uses state and an input event to filter projects as someone types. `app/projects/[slug]/favorite-button.tsx` is also a Client Component because it uses state and a click handler to toggle the favorite label.
2. **Why is your `/projects` page not a Client Component?** `app/projects/page.tsx` only reads the project data and renders the page shell, so it does not need browser state or event handlers. Keeping it on the server avoids sending that page code to the browser.
3. **How does the list get from the server page to the search box?** The server page imports `projects` and passes the array to `<ProjectSearch projects={projects} />`. Next.js sends those serializable project objects across the Server/Client boundary as props.
