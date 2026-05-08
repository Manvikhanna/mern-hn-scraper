# HackerNews Hub

A mini full-stack MERN-style application built with Next.js, MongoDB, React, and Node.js APIs. It scrapes the top 10 stories from Hacker News, stores them in MongoDB, supports JWT authentication, and lets authenticated users bookmark stories.

## Features

- Automatic scrape on server start through Next.js instrumentation
- Manual scrape endpoint: `POST /api/scrape`
- JWT auth endpoints:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
- Story endpoints:
  - `GET /api/stories`
  - `GET /api/stories?page=1&limit=10`
  - `GET /api/stories?bookmarked=true`
  - `GET /api/stories/:id`
  - `POST /api/stories/:id/bookmark`
- React Context API for authentication state
- Protected bookmarks page
- Clean modern UI using plain CSS

## Tech Stack

- Next.js (App Router)
- React
- MongoDB with Mongoose
- JWT authentication
- Cheerio + Axios for scraping

## Folder Structure

```text
app/
  api/
  bookmarks/
  login/
  register/
components/
context/
controllers/
lib/
middleware/
models/
routes/
```

## Environment Variables

Create a `.env.local` file:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/hn-scraper
JWT_SECRET=replace-with-a-secure-secret
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start MongoDB locally.

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`

## Notes

- The scraper runs once automatically when the server boots.
- Pagination is implemented on `GET /api/stories`.
- Bookmark actions require a JWT token in the `Authorization: Bearer <token>` header.
- The frontend stores auth state in `localStorage` and passes the token to protected API calls.
