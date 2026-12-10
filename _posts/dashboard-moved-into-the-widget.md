---
title: "The Zoomment Dashboard Now Lives Inside the Widget"
excerpt: "You no longer need to visit zoomment.com to moderate comments. Sign in from the widget on your own site, and your pages, comments and settings open right there. Here's what changed and what to do if you used the old dashboard."
coverImage: ""
date: "2026-12-10T08:00:00.000Z"
ogImage:
  url: ""
---

Until now, looking after your comments meant leaving your own site: you went to zoomment.com, signed in with a magic link, found your site in the dashboard and moderated from there. That's gone. The dashboard now opens inside the widget, on the site where the comments actually are.

#### Why move it

Most moderation starts on the page. You read a post, see a comment that shouldn't be there, and want it gone. Switching to another website, signing in and finding the same comment again was a lot of steps for a quick delete. Now you sign in where you already are.

It also means zoomment.com no longer has accounts or passwords to look after. The website is just the homepage, the docs and this blog.

#### How to set it up

1. Open any page on your site that has the widget.
2. Click **Sign in** and enter your email. We send you a 6-digit code. There's no password and no magic link to click.
3. Open the account menu and choose **Connect this site**.
4. Copy the `<meta name="zoomment" …>` tag it shows you into the `<head>` of your homepage, publish the change, then paste your homepage URL into the widget to verify.

That's a one-time step. After that, a **Dashboard** button appears in the widget whenever you're signed in. Your readers never see it.

#### What's in the dashboard

- **Pages**: every page on your site that has views or comments, with view counts, comment counts and when the last comment was posted. Click a page to see just its comments.
- **All comments**: newest first, with search by text, author name or email.
- **Delete**: remove any comment, together with its replies. You get a few seconds to undo it if you clicked the wrong one.
- **Settings**: your site's RSS feed link, plus disconnecting the site or deleting your account. Both of those ask for an emailed confirmation code first, so nobody can do them by accident. Disconnecting keeps all the comments on your site.

You still get an email whenever someone comments, as before.

#### If you used the old dashboard

You don't need to start over. Sign in from the widget with the **same email** you used on zoomment.com, and any site you'd already added shows up as connected straight away, with all its comments. If the widget asks you to connect a site you'd added before, check that you're signed in with the right email, or connect it again with the meta tag. Nothing is lost either way.

Old links to `zoomment.com/dashboard` and `zoomment.com/auth`, including ones in old sign-in emails, now take you to the homepage.

#### Readers can sign in too

The same 6-digit code works for your readers. They can still comment as guests with just a name and an email, but if they sign in, all their comments on your site get a **Verified** badge. That includes the ones they posted before signing in. It's an easy way to tell a real regular from someone borrowing their name.

#### Nothing to change in your snippet

All of this is in the widget script itself, so the snippet you pasted months ago keeps working. Sites using `https://cdn.zoomment.com/zoomment.min.js` already have the new version.

If something doesn't work the way this post describes, [open an issue on GitHub](https://github.com/zoomment/zoomment-widget/issues). It's the fastest way to get it fixed.
