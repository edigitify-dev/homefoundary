# Home Foundryy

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

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

The site uses the supplied wordmark and Timeless Bold font for headings, with Montserrat for body copy. Both fonts load through `next/font`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

Add `homefoundaryy.in` and `homefoundaryy.com` as Production domains on the same Vercel project. Set the DNS records at each domain's DNS provider using the values Vercel shows in Settings → Domains.

The custom domains show the Coming Soon page at `/` and redirect other pages to `/`. The Vercel URL serves the full site, with the temporary page available at `/coming-soon`.

Set `COMING_SOON_MODE=false` in Production and redeploy to launch the full site on the custom domains. Set `COMING_SOON_MODE=true` when running `npm run dev` to test the Coming Soon routing on localhost.

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
