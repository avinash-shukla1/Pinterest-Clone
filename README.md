# Pinboard · Pinterest Clone

A visual bookmarking app built with React, Express and MongoDB. Browse a masonry feed, filter by topic, search by creator and preview images before publishing them through Cloudinary.

![Pinboard discovery feed](docs/discover.jpg)

[Mobile discovery](docs/mobile.jpg) · [Upload preview](docs/create.jpg)

## Preview the collection

Use Node.js 22.13+ and npm.

```sh
cd pinterest-frontend
npm ci
npm run dev
```

Open the Vite URL. The ten sample ideas work without a database. Bookmarks stay in the current browser and are kept separately for guests and each account. Community pins load from the API.

## Enable sign-in and publishing

Start MongoDB, then use a second terminal at the repository root.

```sh
cd pinterest-backend
npm ci
cp .env.example .env
node -p "require('node:crypto').randomBytes(32).toString('hex')"
```

On Windows, use `Copy-Item .env.example .env`. Put the generated value in `JWT_SECRET`, confirm `MONGO_URI`, and run `npm run dev`. Keep credentials in the untracked backend environment. Use fresh values for every deployment.

| Setting | Use |
| --- | --- |
| PORT, CLIENT_ORIGIN | API port 5000 and frontend origin by default |
| CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET | Required only for publishing images |
| VITE_API_URL | Optional frontend API origin without the /api suffix. Local Vite proxies to port 5000 |
| DEV_OTP, VITE_DEV_OTP | Optional terminal codes for local development. Both flags must be true to show the UI |

## Request flow

- Create an account or sign in with an email and password. The tab holds a 24-hour bearer token.
- The app loads public pins from `GET /api/pins`. Search covers titles, descriptions and usernames.
- Create previews a JPEG, PNG or WebP up to 5 MB. `POST /api/pins` requires a valid session. The API stores the hosted image URL and owner in MongoDB.
- Development codes expire after ten minutes. The API disables the terminal-code path when `NODE_ENV=production`.

## Verification

Run `npm test` in both directories. In the frontend also run `npm run lint` and `npm run build`. The publish test stubs Cloudinary and the database so it needs no external account.

Sample photos come from the original project's [Unsplash](https://unsplash.com) image references. The files in `pinterest-frontend/public/ideas` retain their original photo IDs. Pinboard is an independent learning project.
