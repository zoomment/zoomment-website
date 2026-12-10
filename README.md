# zoomment.com

The website for [Zoomment](https://zoomment.com): the homepage with the live widget, the benefits and donate pages, the blog, and the per-domain comment RSS feeds.

Site owners don't sign in here. They connect their site and moderate comments from inside the widget (see [zoomment-widget](https://github.com/zoomment)).

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Copy `.env.example` to `.env` first.

Set `NEXT_PUBLIC_API_URL` to the Zoomment API, for example `https://api.zoomment.com/api`. The RSS route (`/rss/[domain]`) reads comments from it, and the widget's "RSS feed" link points there, so keep that route working.

## Where things are

- `app/`: pages (home, benefits, donate, blog, privacy policy)
- `_posts/`: blog posts in Markdown, served at `/blog/[slug]`
- `pages/rss/[domain].tsx`: the comment RSS feed for a domain
- `components/Widget`: loads the live widget from `cdn.zoomment.com`
