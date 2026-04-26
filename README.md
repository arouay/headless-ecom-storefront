# Storefront — ZOWEVI

Customer-facing storefront for the headless e-commerce platform. Next.js 16 App Router, React 19, next-intl, Tailwind.

> **Full-stack documentation lives in the backend repo:** [`../headless-ecom-core/README.md`](../headless-ecom-core/README.md)

## Local development

```bash
npm install
cp .env.local.example .env.local   # or copy values from existing .env.local
npm run dev                        # http://localhost:3001
```

Requires the backend to be running at `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```

The Next config uses `output: 'standalone'`, so `.next/standalone/` contains a self-contained server.

## Docker

This repo is built as part of the main Compose stack — see the [backend README](../headless-ecom-core/README.md#docker).

To build the image standalone:

```bash
docker build -t zowevi-storefront .
docker run -p 3001:3001 \
  -e BACKEND_INTERNAL_URL=http://host.docker.internal:3000 \
  zowevi-storefront
```

## i18n

Locales: `en`, `fr`, `de`, `es`, `it`, `nl`. Translation files in `messages/`. URL pattern: `/[locale]/...`.

The market (currency / country) is independent from the locale — it's resolved server-side via the `X-Market` header sent by the Axios client.

## Key paths

```
src/
├── app/[locale]/        # App Router pages (locale-prefixed)
├── components/          # UI + layout components
├── hooks/               # React Query hooks (use-orders, use-cart, ...)
├── lib/api.ts           # Axios client (auth, market, session interceptors)
├── stores/              # Zustand stores (auth, cart, market)
└── i18n/                # next-intl config
```
