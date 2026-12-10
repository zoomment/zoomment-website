---
title: 'How to Add Comments to a Jekyll Blog'
excerpt: 'Jekyll builds static pages, so it has no comments of its own. Here is how to add Zoomment to your post layout in a few minutes, with no plugin and no server.'
coverImage: ''
date: '2024-03-11T08:00:00.322Z'
ogImage:
  url: ''
---

Jekyll builds plain static pages, so there's nowhere to store comments. Zoomment stores them for you: you add one snippet to your post layout and every post gets a comment section.

#### 1. Open your post layout

Most themes render posts with `_layouts/post.html`. If your theme comes from a gem, the file isn't in your project yet. Run `bundle info --path <theme-name>` to find the theme folder, then copy `_layouts/post.html` from there into your own `_layouts` folder. Your copy takes priority.

#### 2. Paste the snippet

Put this where the comments should appear, usually right after `{{ content }}`:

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

The widget creates a separate thread for each page URL, so you only need to add it once to the layout.

#### 3. Check it locally

Run `bundle exec jekyll serve`, open any post, and you should see the reactions bar and the comment box. Post a test comment to make sure it works.

#### After it's live

Comments work as soon as the page is published. To moderate them and get an email for each new comment, connect the site: click **Sign in** in the widget, enter the code we email you, then choose **Connect this site** and follow the steps. There's more on that, and on every `data-` option, in the [configuration guide](/blog/guide-zoomment-widget-configuration).
