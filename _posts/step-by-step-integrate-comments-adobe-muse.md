---
title: 'How to Add Comments to an Adobe Muse Website'
excerpt: 'Adobe stopped developing Muse in 2018, but plenty of Muse sites are still online. You can still add a comment section to one with an HTML embed.'
coverImage: ''
date: '2024-03-09T05:35:07.322Z'
ogImage:
  url: ''
---

Adobe stopped developing Muse in 2018 and ended support in 2020, but plenty of Muse sites are still online. Muse can still embed custom HTML, and that's all Zoomment needs.

#### 1. Insert an HTML object

Open your project and go to the page that should have comments. Choose **Object → Insert HTML** and paste the snippet:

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

#### 2. Place it on the page

Muse adds the embed as a box you can move around. Drag it below your content and make it as wide as your text column. Give it some height too. The comment list grows as people post, so leave space below it or put it at the very end of the page.

#### 3. Export and upload

Choose **File → Export as HTML** and upload the files to your host as you normally would. The widget only loads on a live page, not inside the Muse editor.

#### 4. Test it

Open the published page and post a test comment.

#### After it's live

Comments work as soon as the page is published. To moderate them and get an email for each new comment, connect the site: click **Sign in** in the widget, enter the code we email you, then choose **Connect this site** and follow the steps. There's more on that, and on every `data-` option, in the [configuration guide](/blog/guide-zoomment-widget-configuration).
