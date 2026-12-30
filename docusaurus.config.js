// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

const guajiAssistantOrigin = process.env.GUAJI_ASSISTANT_ORIGIN?.trim();

// 英文站静态资源挂在 /en/ 子路径下，埋点脚本 src 需带 locale 前缀，否则英文站 404
const localePrefix = process.env.DOCUSAURUS_CURRENT_LOCALE === "en" ? "/en" : "";

const COPYRIGHT_START_YEAR = 2026;
const currentYear = new Date().getFullYear();
const copyrightYearLabel =
  currentYear > COPYRIGHT_START_YEAR
    ? `${COPYRIGHT_START_YEAR}-${currentYear}`
    : `${COPYRIGHT_START_YEAR}`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title:
    process.env.DOCUSAURUS_CURRENT_LOCALE === "en"
      ? "XBurn User Manual"
      : "XBurn 用户手册",
  // tagline: 'Dinosaurs are cool',
  favicon: "img/logo.png",
  // Set the production url of your site here
  url: "https://developer.d-robotics.cc",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  // baseUrl 与各兄弟仓一致取 repo 名(/<projectName>/),产物最终进 gh-pages 的 /xburn_doc 子路径
  baseUrl: "/xburn_doc/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "D-Robotics", // Usually your GitHub org/user name.
  projectName: "xburn_doc", // Usually your repo name.

  // 本地开发用 throw 严格模式；CI 用独立的 docusaurus.ci.config.js
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "throw",

  //add vy xgs for analysis
  scripts: [
    {
      src: `/xburn_doc${localePrefix}/js/umami-events.js`,
      defer: true,
    },
  ],
  headTags: [
    {
      tagName: "script",
      attributes: {
        defer: "defer",
        src: "https://cloud.umami.is/script.js",
        "data-website-id": "b0c771b8-947e-4fa4-8880-606ecab89c36",
      },
    },
  ],

  // add by xgs for translate
  i18n: {
    defaultLocale: "zh-Hans",
    locales: ["zh-Hans", "en"],
    localeConfigs: {
      en: {
        label: "EN",
      },
      "zh-Hans": {
        label: "CN",
      },
    },
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: "/", // 修改默认文档路径
          sidebarPath: "./sidebars.js",
          showLastUpdateTime: true, // 显示文档最后更新时间
        },
        blog: { showReadingTime: true },
        pages: { exclude: ["/imager/**", "**/dl/**"] },
        theme: { customCss: "./src/css/custom.css" },
        sitemap: { lastmod: "date" }, // 生成sitemap时包含最后修改时间
      }),
    ],
  ],
  plugins: [['@d-robotics/docusaurus-plugin-guaji', guajiAssistantOrigin ? { assistantOrigin: guajiAssistantOrigin } : {}], ],
  markdown: {
    mermaid: true,
  },
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "img/docusaurus-social-card.jpg",
      // ✅ 新增：支持 h2 ~ h5 add by xgs for table of contents
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 5,
    },
      navbar: {
        title: "D-Robotics",
        logo: {
          alt: "地瓜 logo",
          src: "img/logo.png",
          href: "https://d-robotics.cc/", // brand 由 src/theme/Navbar/Logo swizzle 接管,此 href 不生效
        },
        items: [
          {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            position: "left",
            label: "XBurn",
          },
          {
            href: "https://developer.d-robotics.cc/",
            label: "Community",
            position: "left",
          },

          {
            href: "https://github.com/D-Robotics",
            label: "GitHub",
            position: "right",
          },
          // add by xgs for translate show
          {
            type: "localeDropdown",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "联系我们",
            items: [
              {
                label: "GitHub",
                href: "https://github.com/D-Robotics",
              },
            ],
          },
        ],
        copyright: `Copyright © ${copyrightYearLabel} D-Robotics.`,
      },
      algolia: {
        appId: process.env.ALGOLIA_APP_ID || "1VU781LYTV",
        apiKey: process.env.ALGOLIA_SEARCH_API_KEY || "fb65c6e54a52ce6fba0645bd2630e79b",
        indexName: process.env.ALGOLIA_INDEX_NAME || "xburn_doc",
        contextualSearch: true,
        searchPagePath: "search",
        // 本站无结果时给一条「在全部手册中搜索」，落到资料中心（联邦索引覆盖 18 个站）。
        getMissingResultsUrl: ({ query }) => {
          const isEn =
            typeof window !== "undefined" &&
            /\/en(\/|$)/.test(window.location.pathname);
          const base = isEn ? "/rdk_doc_center/en/" : "/rdk_doc_center/";
          return `${base}?q=${encodeURIComponent(query || "")}`;
        },
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
  themes: ["@docusaurus/theme-mermaid"],
};

export default config;
