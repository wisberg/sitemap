# SiteMap  
### A radar for the modern web

**Sitemap** is a Chrome extension that scans any website and reveals everything powering it — the tech stack, cookies, scripts, SEO metadata, sitemaps, social previews, and more.  
Inspired by [BuiltWith](https://builtwith.com), rebuilt to be faster, visual, and entirely local.

![Sitemap Preview](assets/screenshot.png)

---

## 🚀 Features

| Category | What It Does |
|-----------|---------------|
| **Tech Stack Detection** | Instantly identifies frameworks, CMSs, and UI libraries (WordPress, Shopify, React, Webflow, Tailwind, etc.) |
| **Sitemap Explorer** | Visualize internal links and page structure. |
| **Analytics & Marketing** | Detects tracking scripts, ad pixels, and cookies (Google, Meta, Hotjar, TikTok, and more). |
| **Social Preview** | Shows how a page looks when shared on X, Facebook, or LinkedIn. |
| **Hosting & DNS** | Displays IPs, CNAME, and provider information (Cloudflare, Netlify, Vercel, etc.). |
| **Design Signals** | Automatically grabs favicons, logos, and branding icons. |

All scans run **locally in your browser** — no data leaves your machine.

---

## ⚙️ How It Works

Sitemap injects a small detection script into the current tab via Chrome’s `scripting` API.  
The script parses HTML, meta tags, scripts, and cookies to build a snapshot of the site’s infrastructure.

Example detector (from `detect.js`):

```js
const isWordPress = () => {
  const metaSignal = metaKeyContains('generator', 'wordpress');
  const pathSignals = [
    /\/wp-content\//.test(html),
    /\/wp-includes\//.test(html),
    /\bwp-json\b/.test(html)
  ];
  return metaSignal && pathSignals.length >= 1;
};
