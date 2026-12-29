/**
 * 站点内容配置 —— 改这里即可换成你自己的主页。
 * Edit this file to personalize the template.
 */
window.SITE = {
  name: "林夏",
  handle: "@linxia",
  role: "独立开发者 · 写作者",
  location: "杭州",
  status: "正在做个人博客",
  tagline: "把日子过成喜欢的样子，也把喜欢的事慢慢做成。",
  bio: "你好，我是林夏。平时写代码、记笔记，也喜欢在傍晚散步。这个主页是一份可直接改的模板：名字、简介、链接和作品都可以换成你自己的。",
  email: "hello@example.com",
  avatar: "assets/avatar.jpg",
  nav: [
    { id: "home", label: "首页" },
    { id: "about", label: "关于" },
    { id: "works", label: "足迹" },
    { id: "contact", label: "联系" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/fengxi2233/own-blog-grok" },
    { label: "博客", href: "#works" },
    { label: "邮件", href: "mailto:hello@example.com" },
  ],
  about: {
    title: "关于我",
    paragraphs: [
      "我关注简洁的产品、可读的文字，以及能让人停下来看一眼的界面。",
      "工作之外，我会整理旅行照片、听旧歌，并在笔记本里记下突然冒出来的句子。",
    ],
    facts: [
      { label: "所在地", value: "杭州" },
      { label: "身份", value: "独立开发者" },
      { label: "兴趣", value: "写作 / 摄影 / 散步" },
    ],
  },
  works: {
    title: "最近足迹",
    items: [
      {
        title: "个人博客草稿",
        meta: "写作",
        desc: "把零散想法收成可以慢慢读的文章。",
      },
      {
        title: "界面小品",
        meta: "设计",
        desc: "练习液态玻璃、留白和更安静的控件。",
      },
      {
        title: "周末散步地图",
        meta: "生活",
        desc: "记录城市里光线最好的几条小路。",
      },
    ],
  },
  contact: {
    title: "来信就好",
    text: "合作、约稿，或只是想打个招呼，都可以写信给我。",
    action: "写一封邮件",
  },
  footer: "页面内容可在 content.js 中修改 · 背景为原创二次元插画",
};
