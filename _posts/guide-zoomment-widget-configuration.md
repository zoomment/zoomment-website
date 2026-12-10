---
title: "Zoomment Widget Options: Every data- Attribute Explained"
excerpt: "The widget has five settings, all set with data- attributes on the div: theme, language, avatar style, emoji reactions and page views. Here is what each one does, plus how to connect your site to moderate comments."
coverImage: ""
date: "2024-03-15T05:35:07.322Z"
ogImage:
  url: ""
---

Everything about the widget is set with `data-` attributes on the `<div id="zoomment">`. There are five of them, and all are optional:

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

If you change an attribute with JavaScript after the page loads, for example when a visitor switches your site to dark mode, the widget picks up the new value straight away.

#### data-theme

`light` (the default), `dark` or `black`. Use `dark` for dark grey pages and `black` for pages with a pure black background. Any other value falls back to `light`.

#### data-language

Sets the language of the widget's buttons and messages. It doesn't translate comments. Seven languages are available:

- `en`: English (the default)
- `hy`: Armenian
- `hyw`: Western Armenian
- `ru`: Russian
- `zh`: Chinese
- `es`: Spanish
- `ar`: Arabic. The widget switches to right-to-left layout.

Want another language? The translations are plain JSON files in the [widget repository](https://github.com/zoomment), and pull requests are welcome.

#### data-gravatar

Avatars come from [Gravatar](https://gravatar.com), based on the commenter's email. This attribute picks what to show for people who don't have a Gravatar. The default is `monsterid`. The value is passed straight to Gravatar, so any of its styles work:

- `mp`: a grey silhouette
- `identicon`: a geometric pattern
- `monsterid`: a little monster
- `wavatar`: a cartoon face
- `retro`: an 8-bit pixel face
- `robohash`: a robot
- `blank`: nothing, just an empty space

Each generated avatar is based on the email, so the same person gets the same picture every time.

#### data-emotions

The emoji readers can use to react to the page, separated by commas. Use any emoji you like, in any order. Duplicates are ignored. Each reader can pick one reaction per page and change it later.

Leave the attribute out, or set it to an empty string, to hide the reactions bar.

#### data-visitors

Set it to `"true"` to show how many people have viewed the page above the comments. Each browser counts once per page. Any other value, or no attribute, hides the count.

#### Moderating comments

Comments appear as soon as they're posted. To manage them, connect your site to your account. You do this from inside the widget on your own site:

1. Click **Sign in** in the widget and enter the 6-digit code we email you. No password needed.
2. Open the account menu and choose **Connect this site**.
3. Copy the `<meta name="zoomment" …>` tag it shows you into the `<head>` of your homepage and publish the change.
4. Paste your homepage URL into the widget and verify it.

Once your site is connected, a **Dashboard** button appears in the widget, but only for you. It lists your pages with their views and comment counts. You can search all comments, delete any of them (with a few seconds to undo), and find your site's RSS feed. You'll also get an email whenever someone comments.
