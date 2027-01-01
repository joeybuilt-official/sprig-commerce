# Sprig Commerce

Self-hostable, multi-brand e-commerce for regulated D2C products. Starting with Nava Bloom (Everyday Herbal).

## Local Development

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Static export is written to `dist/`.

## Project Structure

- `app/` — Next.js App Router pages
- `components/` — Shared UI components
- `lib/data.ts` — Hardcoded Nava Bloom brand and product data
- `lib/cart.ts` — Client-side cart context using localStorage

## Deploy

Configured for static export. Deploy `dist/` to any static host (Vercel, Netlify, Coolify, etc.).

## License

MIT — see [LICENSE](./LICENSE).
