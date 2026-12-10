import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import { Routes, Route } from "react-router-dom";
import { resolve } from "node:path";
import { createServer } from "vite";
import { JSDOM } from "jsdom";

const template = await readFile("dist/index.html", "utf8");
const vite = await createServer({
  configFile: false,
  esbuild: { jsx: "automatic" },
  resolve: { alias: { "@": resolve("src") } },
  server: { middlewareMode: true, hmr: false },
  appType: "custom"
});
let articles;
try {
  const { blogPosts } = await vite.ssrLoadModule("/src/data/blogPosts.ts");
  const { default: ArticlePage } = await vite.ssrLoadModule("/src/pages/BlogPostPage.tsx");
  articles = blogPosts.filter(post => post.articleSchema).map(post => ({
    ...post,
    renderedPage: renderToString(h(StaticRouter, { location: "/blog/" + post.slug },
      h(Routes, null, h(Route, { path: "/blog/:slug", element: h(ArticlePage) }))))
  }));
} finally {
  await vite.close();
}


for (const article of articles) {
  const dom = new JSDOM(template);
  const { document } = dom.window;
  const url = article.articleSchema["@graph"][0].mainEntityOfPage;
  const image = new URL(article.featuredImage, url).href;
  const baseHead = document.createElement("template");
  baseHead.id = "adfw-base-head";
  document.body.append(baseHead);
  const selectors = [
    "title", 'meta[name="description"]', 'link[rel="canonical"]',
    'meta[property^="og:"]:not([property="og:site_name"])', 'meta[name^="twitter:"]',
    'script[type="application/ld+json"]'
  ];
  for (const tag of document.head.querySelectorAll(selectors.join(","))) {
    baseHead.content.append(tag);
  }
  function add(tag, attributes, text = "") {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    element.setAttribute("data-adfw-head", "");
    element.textContent = text;
    document.head.append(element);
  }
  add("title", {}, article.seoTitle);
  add("link", { rel: "canonical", href: url });
  for (const [name, content] of Object.entries({
    description: (article.seoDescription ?? article.excerpt), "twitter:card": "summary_large_image",
    "twitter:title": article.seoTitle, "twitter:description": (article.seoDescription ?? article.excerpt), "twitter:image": image
  })) add("meta", { name, content });
  for (const [property, content] of Object.entries({
    "og:type": "article", "og:title": article.seoTitle, "og:description": (article.seoDescription ?? article.excerpt),
    "og:url": url, "og:image": image, "article:published_time": article.publishedAt, "article:author": "Rachit Yadav"
  })) add("meta", { property, content });
  add("script", { type: "application/ld+json" }, JSON.stringify(article.articleSchema).replaceAll("<", "\\u003c"));
  document.getElementById("root").innerHTML = article.renderedPage;
  const directory = "dist/blog/" + article.slug;
  await mkdir(directory, { recursive: true });
  await writeFile(directory + "/index.html", dom.serialize());
  dom.window.close();
}
