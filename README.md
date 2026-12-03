# reactjs-tp

- A ReactJS web application 
- Built with:
  - Vite
  - Firebase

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
