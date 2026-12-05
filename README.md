# reactjs-tp

- A ReactJS web application 
- Built with:
  - Vite
  - Firebase
  - React-Toastify

Developed for Talento Tech.

## Prerequisites

- [Node.js](https://nodejs.org/) (includes `npm`)

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables by copying `.env.example` to `.env` and filling in your values:

   ```bash
   cp .env.example .env
   ```

   - `VITE_IMGBB_API_KEY`: API key from [ImgBB](https://api.imgbb.com/) used to upload product images.
   - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`: Web app configuration from your [Firebase](https://console.firebase.google.com/) project.

3. Start the development server:

   ```bash
   npm run dev
   ```

## Testing

Run tests with Vitest:

```bash
npx vitest
```

To run the test suite once without watch mode:

```bash
npx vitest run
```

## Build

Create a production build:

```bash
npm run build
```

To build the project, package the `dist/` output into `dist.zip`, and remove the temporary `dist/` folder (requires `zip`):

```bash
sh build-dist-dot-zip.sh
```
