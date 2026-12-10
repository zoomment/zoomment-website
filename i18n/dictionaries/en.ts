// The source text. Every other dictionary must match this shape.

const en = {
  meta: {
    title: 'Zoomment: free, open-source comments for any website',
    description:
      "Add comments to a static site, blog or web app with one snippet. Readers don't need a GitHub account. No ads, no paid plans, open source.",
  },

  nav: {
    home: 'Zoomment home',
    main: 'Main',
    benefits: 'Benefits',
    blog: 'Blog',
    github: 'GitHub',
    donate: 'Donate',
    language: 'Language',
  },

  footer: {
    endLine: 'Every post deserves a reply.',
    endNote: 'Zoomment is free, open source and paid for by donations, not ads.',
    chipIn: 'Chip in',
    madeBy: 'Made by',
    label: 'Footer',
    zoomment: 'Zoomment',
    benefits: 'Benefits',
    donate: 'Donate',
    productHunt: 'Product Hunt',
    privacy: 'Privacy Policy',
    resources: 'Resources',
    blog: 'Blog',
    widgetOptions: 'Widget options',
    sourceCode: 'Source code',
  },

  snippet: {
    copy: 'Copy snippet',
    copied: 'Copied!',
    pressToCopy: 'Press ⌘C / Ctrl+C',
    copiedStatus: 'Snippet copied to clipboard',
    sfx: 'Klak!',
    options: 'All widget options',
  },

  widget: {
    loading: 'Loading comments',
  },

  home: {
    headline: { line: 'Let your readers', mark: 'talk back' },
    promise:
      'Free, open-source comments for any website. Paste one snippet, and readers can reply without a GitHub account.',
    tryIt: 'Try the live widget ↓',
    howItWorks: 'How it works',
    step1: '1. Your post',
    commentsGoHere: 'comments go here',
    step2: '2. Paste this in',
    hint: "Put it where the comments should appear. That's the whole install.",
    step3: '3. They talk back',
    balloons: [
      'Great post! Fixed my build in one go.',
      'Same thing on my Hugo site. Thanks!',
    ],
    sample: 'Example comments',
    liveTitle: "4. Your turn. It's live.",
    liveIntro:
      'This is Zoomment running on this page. Leave a comment or a reaction and see exactly what your readers will get.',
    onAir: 'Live',
    meanwhile: 'Meanwhile, behind the panels…',
    whyLabel: 'Why Zoomment',
    free: {
      title: 'No ads. No paid tiers. Ever.',
      body: 'Zoomment is paid for by people who use it, through GitHub Sponsors and Open Collective. Your readers never see a sponsored row.',
      link: "How it's funded",
    },
    open: {
      caption: 'Open source',
      balloon: 'Read the code. Fork it. Host it yourself.',
      body: 'Every line is on GitHub, and you can run your own instance if you want full control of your data.',
    },
    login: {
      caption: 'No GitHub login',
      balloon: 'Wait, I can just… comment?',
      body: "Your readers aren't all developers. They type a name, an email and a comment, and that's it. Their email stays private.",
    },
    extras: {
      caption: 'All in the same snippet',
      items: [
        { word: '❤️ 😀 💡', label: 'Emoji reactions, you pick the set' },
        { word: 'Replies', label: 'Readers can answer each other' },
        { word: 'Ding!', label: 'An email when someone comments' },
        { word: 'RSS', label: 'A feed of every new comment' },
        { word: 'Views', label: 'Page view counts' },
        { word: 'Moderate', label: 'Search and delete, right in the widget' },
      ],
    },
    guides: {
      title: 'Works with your stack',
      body: 'Anything that serves HTML can host Zoomment. Step-by-step guides:',
      all: 'All widget options',
    },
  },

  benefits: {
    meta: {
      title: 'What Zoomment does | Zoomment',
      description:
        'Comments, replies, emoji reactions, page views, email alerts and an RSS feed, from one free, open-source snippet. Moderate right inside the widget.',
    },
    title: 'Benefits',
    intro:
      "Everything below comes with the same free snippet. There's no paid plan with extra features.",
    // Same order as the layout in views/Benefits.
    items: [
      {
        title: '🙌 Open source',
        body: "All of Zoomment is on GitHub: the widget, the server and this website. You can read how your readers' data is handled, send a fix, or run your own copy with Node.js and MongoDB if you'd rather keep everything on your own server.",
      },
      {
        title: '🛠️ Moderate in place',
        body: "Sign in on your own site and connect it once. From then on, a Dashboard button in the widget lists your pages and comments. Search them and delete anything that shouldn't be there.",
      },
      {
        title: '🔔 Email alerts',
        body: "Once your site is connected, you get an email whenever someone comments. Comments you write yourself don't trigger one.",
      },
      {
        title: '📠 RSS for comments',
        body: 'Every connected site gets an RSS feed of its latest comments. Follow it in your feed reader instead of checking each post.',
      },
      {
        title: '⚙️ Fits your site',
        body: 'Pick a light, dark or black theme and one of seven languages: English, Armenian, Western Armenian, Russian, Chinese, Spanish or Arabic. Arabic switches the widget to right-to-left.',
      },
      {
        title: '👍 Reactions',
        body: 'Readers can react to the whole page with one click. You choose the emoji, any set you like, or leave the list empty to turn reactions off. Comments also get upvotes and downvotes.',
      },
      {
        title: '📋 One snippet',
        body: 'Installing Zoomment means pasting a div and a script tag into your template. If your site lets you add HTML, it can have comments. No build step, no plugin, no backend to run.',
      },
      {
        title: '👁️ Page views',
        body: 'Add data-visitors="true" and the widget shows how many people have read the page. Each browser counts once.',
      },
      {
        title: '💬 No account needed',
        body: "Readers comment with just a name and an email. The email isn't shown to anyone else. They can reply to each other, and if they want, sign in with a 6-digit code from their inbox to get a Verified badge. No password, no GitHub, no social login.",
      },
    ],
    close:
      'Want to see it before you install it? The homepage runs the real widget. Leave a comment there and look around.',
    cta: 'Get the snippet',
  },

  donate: {
    meta: {
      title: 'Donate | Zoomment',
      description:
        'Zoomment has no ads and no paid plans. Donations through GitHub Sponsors and Open Collective pay for its servers and development.',
    },
    title: { before: 'Donate', mark: 'today', after: '' },
    intro:
      "Zoomment has no ads and no paid plans, so donations are what pay for the servers, the email sending and the time spent on new features. If it's useful on your site, chipping in keeps it running.",
    github:
      "Sponsor monthly or once from your GitHub account. It's the easiest option if you already have one.",
    openCollective:
      'Pay by card without a GitHub account. Every donation and every expense is listed publicly, so you can see where the money goes.',
    // {name} is replaced with "GitHub" or "Open Collective".
    donateOn: 'Donate on {name}',
  },
};

export default en;

// Widens string literals so translations can hold any text.
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof en>;
