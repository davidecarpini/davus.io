# davus.io

Davide Carpini’s personal site, built with Next.js, TypeScript and plain CSS.

## Development

Use Node.js 22 or 24 and npm.

```sh
npm install
npm run dev
```

Edit `app/[[...lang]]/page.tsx` for Italian and English copy and `app/globals.css` for typography. The home page remembers the language selected at `/it/` or `/en/`.

## Static build

```sh
npm run typecheck
npm run build
```

Cloudflare Pages builds `main` with `npm run build` and serves the exported `out/` directory.
