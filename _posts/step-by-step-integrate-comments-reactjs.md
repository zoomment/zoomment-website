---
title: 'How to Add Comments to a React App'
excerpt: 'A small React component that loads the Zoomment widget when it mounts and cleans up when it unmounts. Copy it, drop it into a post page, done.'
coverImage: ''
date: '2024-03-12T08:00:00.322Z'
ogImage:
  url: ''
---

The Zoomment widget is a plain script that looks for `<div id="zoomment">` on the page. In React, the cleanest way to use it is a small component that renders the div and adds the script when it mounts.

#### 1. Create the component

```jsx
import { useEffect } from 'react';

export default function Comments() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.zoomment.com/zoomment.min.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div
      id="zoomment"
      data-theme="light"
      data-language="en"
      data-gravatar="monsterid"
      data-emotions="❤️,😀,🪄,🥸,💡,🤔,💩,😢"
      data-visitors="true"
    />
  );
}
```

The script only loads on pages that render `<Comments />`, so the rest of your app stays as light as it was.

#### 2. Use it on your post page

```jsx
import Comments from './Comments';

export default function Post({ post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.html }} />
      <Comments />
    </article>
  );
}
```

Only render one `<Comments />` per page, since the widget looks for a single element with `id="zoomment"`. Threads are tied to the page URL, so each route gets its own comments.

#### 3. Using Next.js?

The component uses `useEffect`, so in the App Router add `'use client'` at the top of the file.

#### After it's live

Comments work as soon as the page is deployed. To moderate them and get an email for each new comment, connect the site: click **Sign in** in the widget, enter the code we email you, then choose **Connect this site** and follow the steps. There's more on that, and on every `data-` option, in the [configuration guide](/blog/guide-zoomment-widget-configuration).
