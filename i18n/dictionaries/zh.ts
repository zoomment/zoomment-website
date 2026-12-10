import type { Dictionary } from './en';

const zh: Dictionary = {
  meta: {
    title: 'Zoomment：免费、开源、适用于任何网站的评论系统',
    description:
      '只需一段代码，即可为静态网站、博客或 Web 应用添加评论。读者无需 GitHub 账号。无广告，无付费套餐，完全开源。',
  },

  nav: {
    home: 'Zoomment 首页',
    main: '主导航',
    benefits: '功能',
    blog: '博客',
    github: 'GitHub',
    donate: '捐助',
    language: '语言',
  },

  footer: {
    endLine: '每篇文章都值得一条回复。',
    endNote: 'Zoomment 免费、开源，靠捐助而非广告维持运营。',
    chipIn: '支持一下',
    madeBy: '作者：',
    label: '页脚',
    zoomment: 'Zoomment',
    benefits: '功能',
    donate: '捐助',
    productHunt: 'Product Hunt',
    privacy: '隐私政策',
    resources: '资源',
    blog: '博客',
    widgetOptions: '组件选项',
    sourceCode: '源代码',
  },

  snippet: {
    copy: '复制代码',
    copied: '已复制！',
    pressToCopy: '按 ⌘C / Ctrl+C',
    copiedStatus: '代码已复制到剪贴板',
    sfx: '咔嗒！',
    options: '全部组件选项',
  },

  widget: {
    loading: '正在加载评论',
  },

  home: {
    headline: { line: '让读者', mark: '开口说话' },
    promise:
      '免费、开源、适用于任何网站的评论系统。粘贴一段代码，读者无需 GitHub 账号就能回复。',
    tryIt: '试试实时组件 ↓',
    howItWorks: '使用方法',
    step1: '1. 你的文章',
    commentsGoHere: '评论显示在这里',
    step2: '2. 粘贴这段代码',
    hint: '放在你希望显示评论的位置。安装就这么简单。',
    step3: '3. 读者开始回复',
    balloons: ['写得太好了！我的构建一次就修好了。', '我的 Hugo 网站也是这样。谢谢！'],
    sample: '示例评论',
    liveTitle: '4. 轮到你了，这是实时的。',
    liveIntro:
      '这就是在本页运行的 Zoomment。留下一条评论或一个表情回应，看看你的读者会看到什么。',
    onAir: '直播中',
    meanwhile: '与此同时，在画格背后……',
    whyLabel: '为什么选择 Zoomment',
    free: {
      title: '没有广告。没有付费套餐。永远不会有。',
      body: 'Zoomment 的费用由使用者通过 GitHub Sponsors 和 Open Collective 承担。你的读者永远不会看到推广内容。',
      link: '资金来源',
    },
    open: {
      caption: '开源',
      balloon: '阅读代码，Fork 它，自己部署。',
      body: '每一行代码都在 GitHub 上。如果想完全掌控自己的数据，你可以运行自己的实例。',
    },
    login: {
      caption: '无需 GitHub 登录',
      balloon: '等等，我直接……就能评论？',
      body: '你的读者并不都是开发者。他们只需填写名字、邮箱和评论即可，邮箱不会公开。',
    },
    extras: {
      caption: '同一段代码全都包含',
      items: [
        { word: '❤️ 😀 💡', label: '表情回应，表情由你挑选' },
        { word: '回复', label: '读者之间可以互相回复' },
        { word: '叮！', label: '有人评论时发邮件通知你' },
        { word: 'RSS', label: '所有新评论的订阅源' },
        { word: '浏览量', label: '页面浏览计数' },
        { word: '管理', label: '直接在组件里搜索和删除' },
      ],
    },
    guides: {
      title: '适配你的技术栈',
      body: '任何能输出 HTML 的网站都能使用 Zoomment。分步指南（英文）：',
      all: '全部组件选项',
    },
  },

  benefits: {
    meta: {
      title: 'Zoomment 能做什么 | Zoomment',
      description:
        '评论、回复、表情回应、浏览量、邮件提醒和 RSS 订阅，全部来自一段免费开源的代码。直接在组件内管理评论。',
    },
    title: '功能',
    intro: '以下所有功能都包含在同一段免费代码里。没有附带额外功能的付费套餐。',
    items: [
      {
        title: '🙌 开源',
        body: 'Zoomment 的全部代码都在 GitHub 上：组件、服务器和这个网站。你可以查看读者数据是如何处理的、提交修复，或者用 Node.js 和 MongoDB 运行自己的副本，把一切留在自己的服务器上。',
      },
      {
        title: '🛠️ 就地管理',
        body: '在你自己的网站上登录并完成一次连接。之后，组件里的“控制台”按钮会列出你的页面和评论。你可以搜索，并删除任何不该出现的内容。',
      },
      {
        title: '🔔 邮件提醒',
        body: '网站连接后，每当有人评论你都会收到一封邮件。你自己发的评论不会触发提醒。',
      },
      {
        title: '📠 评论 RSS',
        body: '每个已连接的网站都有一个最新评论的 RSS 订阅源。在阅读器里订阅它，不必逐篇查看文章。',
      },
      {
        title: '⚙️ 适配你的网站',
        body: '可选浅色、深色或纯黑主题，以及七种语言之一：英语、亚美尼亚语、西亚美尼亚语、俄语、中文、西班牙语或阿拉伯语。选择阿拉伯语时，组件会切换为从右到左排版。',
      },
      {
        title: '👍 表情回应',
        body: '读者一键即可对整个页面作出回应。表情由你决定，任意组合都行；留空则关闭回应功能。评论也支持顶和踩。',
      },
      {
        title: '📋 一段代码',
        body: '安装 Zoomment 只需在模板里粘贴一个 div 和一个 script 标签。只要你的网站能添加 HTML，就能有评论。无需构建，无需插件，无需自己运行后端。',
      },
      {
        title: '👁️ 浏览量',
        body: '加上 data-visitors="true"，组件就会显示有多少人读过这个页面。每个浏览器只计一次。',
      },
      {
        title: '💬 无需注册',
        body: '读者只需名字和邮箱即可评论，邮箱不会展示给其他人。读者之间可以互相回复；如果愿意，还可以用邮箱收到的 6 位验证码登录，获得“已验证”标记。无需密码，无需 GitHub，无需社交账号登录。',
      },
    ],
    close: '想在安装前先看看？首页运行着真实的组件。去那里留条评论，四处看看吧。',
    cta: '获取代码',
  },

  donate: {
    meta: {
      title: '捐助 | Zoomment',
      description:
        'Zoomment 没有广告，也没有付费套餐。通过 GitHub Sponsors 和 Open Collective 的捐助支付服务器和开发费用。',
    },
    title: { before: '今天就', mark: '支持我们', after: '' },
    intro:
      'Zoomment 没有广告，也没有付费套餐，服务器、邮件发送和开发新功能的时间都靠捐助支撑。如果它对你的网站有用，你的支持能让它继续运行。',
    github: '通过你的 GitHub 账号按月或一次性赞助。如果你已经有账号，这是最简单的方式。',
    openCollective:
      '无需 GitHub 账号，用银行卡支付。每一笔捐助和支出都公开列出，你可以看到钱花在了哪里。',
    donateOn: '在 {name} 上捐助',
  },
};

export default zh;
