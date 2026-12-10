---
title: 'How to Add Comments to a Hugo Site'
excerpt: 'Hugo is fast because it only outputs static files, which also means no built-in comments. This guide adds Zoomment to your single-post template.'
coverImage: ''
date: '2024-03-10T02:11:00.322Z'
ogImage:
  url: ''
---

Hugo only outputs static files, so comments need to live somewhere else. With Zoomment you add one snippet to a template and Hugo doesn't need to know anything about it.

#### 1. Find your single-page template

Post pages are usually rendered by `layouts/_default/single.html`, or by `layouts/posts/single.html` if your theme has a template just for posts. If the file only exists under `themes/<your-theme>/layouts/`, copy it to the same path in your project's own `layouts` folder. Hugo uses your copy first, and theme updates won't overwrite it.

#### 2. Paste the snippet

Add it below `{{ .Content }}`, inside the main block:

```html
<div
  id="zoomment"
  data-theme="light"
  data-language="en"
  data-gravatar="monsterid"
  data-emotions="❤️,😀,🪄,🥸,💡,🤔,💩,😢"
  data-visitors="true"
></div>
<script src="https://cdn.zoomment.com/zoomment.min.js"></script>
```

Every page gets its own comment thread, based on its URL.

#### 3. Check it locally

Run `hugo server`, open a post at `http://localhost:1313`, and post a test comment.

#### After it's live

Comments work as soon as the page is published. To moderate them and get an email for each new comment, connect the site: click **Sign in** in the widget, enter the code we email you, then choose **Connect this site** and follow the steps. There's more on that, and on every `data-` option, in the [configuration guide](/blog/guide-zoomment-widget-configuration).
