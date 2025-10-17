/* eslint-disable no-undef */
// Detection logic injected into the active tab via chrome.scripting.executeScript.
async function detectTechnologies() {
  const html = document.documentElement?.outerHTML?.toLowerCase() || '';
  const bodyHtml = document.body?.innerHTML?.toLowerCase() || '';
  const textContent = document.body?.innerText?.toLowerCase() || '';

  const metaTags = Array.from(document.querySelectorAll('meta[name], meta[property]') || []);
  const metaByKey = {};
  const metaFirstValue = {};
  for (const meta of metaTags) {
    const key = (meta.getAttribute('name') || meta.getAttribute('property') || '').toLowerCase();
    if (!key) {
      continue;
    }
    const rawValue = meta.getAttribute('content') || '';
    const value = rawValue.toLowerCase();
    metaByKey[key] = metaByKey[key] ? `${metaByKey[key]} ${value}` : value;
    if (!metaFirstValue[key] && rawValue) {
      metaFirstValue[key] = rawValue;
    }
  }
  const metaContent = Object.entries(metaByKey)
    .map(([key, value]) => `${key}:${value}`)
    .join(' ');

  const scriptNodes = Array.from(document.scripts || []);
  const scriptsCombined = scriptNodes
    .map((script) => `${script.src} ${script.textContent}`.toLowerCase())
    .join(' ');
  const scriptSrcs = scriptNodes
    .map((script) => script.src || '')
    .filter(Boolean);

  const linkNodes = Array.from(document.querySelectorAll('link[href]') || []);
  const linkHrefs = linkNodes
    .map((link) => (link.href || '').toLowerCase())
    .join(' ');

  const hasMeta = (needle) => metaContent.includes(needle);
  const metaKeyContains = (key, needle) => (metaByKey[key] || '').includes(needle);
  const hasHtml = (needle) => html.includes(needle);
  const hasBody = (needle) => bodyHtml.includes(needle);
  const hasText = (needle) => textContent.includes(needle);
  const hasScript = (needle) => scriptsCombined.includes(needle);
  const hasLink = (needle) => linkHrefs.includes(needle);
  const getMeta = (...keys) => {
    for (const key of keys) {
      const value = metaFirstValue[key.toLowerCase()];
      if (value) {
        return value;
      }
    }
    return '';
  };

const SOCIAL_HOST_MAP = [
  { match: 'twitter.com', id: 'twitter', name: 'Twitter' },
  { match: 'x.com', id: 'x', name: 'X' },
  { match: 'facebook.com', id: 'facebook', name: 'Facebook' },
  { match: 'instagram.com', id: 'instagram', name: 'Instagram' },
    { match: 'linkedin.com', id: 'linkedin', name: 'LinkedIn' },
    { match: 'youtube.com', id: 'youtube', name: 'YouTube' },
    { match: 'youtu.be', id: 'youtube', name: 'YouTube' },
    { match: 'tiktok.com', id: 'tiktok', name: 'TikTok' },
    { match: 'pinterest.com', id: 'pinterest', name: 'Pinterest' },
    { match: 'snapchat.com', id: 'snapchat', name: 'Snapchat' },
    { match: 'threads.net', id: 'threads', name: 'Threads' },
    { match: 'mastodon.social', id: 'mastodon', name: 'Mastodon' },
    { match: 'github.com', id: 'github', name: 'GitHub' },
  { match: 'dribbble.com', id: 'dribbble', name: 'Dribbble' },
  { match: 'behance.net', id: 'behance', name: 'Behance' }
];

const TECHNOLOGY_INFO = {
  'wordpress': { description: 'WordPress powers a majority of blogs and business sites with a plugin-friendly PHP CMS.', homepage: 'https://wordpress.org/' },
  'woocommerce': { description: 'WooCommerce adds flexible storefront features to WordPress for selling products online.', homepage: 'https://woocommerce.com/' },
  'elementor': { description: 'Elementor is a drag-and-drop site builder that layers design tools onto WordPress.', homepage: 'https://elementor.com/' },
  'shopify': { description: 'Shopify is a hosted commerce platform for building scalable online shops.', homepage: 'https://www.shopify.com/' },
  'shopify-hydrogen': { description: 'Hydrogen is Shopify\'s React-based toolkit for building custom storefronts.', homepage: 'https://hydrogen.shopify.dev/' },
  'webflow': { description: 'Webflow lets teams design, build, and publish responsive sites without touching code.', homepage: 'https://webflow.com/' },
  'framer': { description: 'Framer turns design prototypes into production-ready marketing sites.', homepage: 'https://www.framer.com/' },
  'squarespace': { description: 'Squarespace provides templated websites and commerce for creatives and small businesses.', homepage: 'https://www.squarespace.com/' },
  'wix': { description: 'Wix is an all-in-one website builder with templates, business tools, and hosting.', homepage: 'https://www.wix.com/' },
  'bigcommerce': { description: 'BigCommerce is a SaaS platform for mid-market companies selling online and in-store.', homepage: 'https://www.bigcommerce.com/' },
  'magento': { description: 'Adobe Commerce (Magento) is an open, extensible ecommerce platform for complex catalogs.', homepage: 'https://business.adobe.com/products/magento/magento-commerce.html' },
  'drupal': { description: 'Drupal is an open-source CMS favored for security, multilingual, and enterprise use cases.', homepage: 'https://www.drupal.org/' },
  'joomla': { description: 'Joomla is a community-driven CMS offering modular sites with multilingual support.', homepage: 'https://www.joomla.org/' },
  'ghost': { description: 'Ghost is a modern, headless-first publishing platform for newsletters and blogs.', homepage: 'https://ghost.org/' },
  'hubspot-cms': { description: 'HubSpot CMS Hub combines content management with CRM-backed marketing automation.', homepage: 'https://www.hubspot.com/products/cms' },
  'hugo': { description: 'Hugo is a fast static site generator written in Go for content-heavy sites.', homepage: 'https://gohugo.io/' },
  'jekyll': { description: 'Jekyll builds static blogs from Markdown and powers GitHub Pages.', homepage: 'https://jekyllrb.com/' },
  'eleventy': { description: 'Eleventy is a flexible static site generator supporting multiple templating languages.', homepage: 'https://www.11ty.dev/' },
  'gatsby': { description: 'Gatsby is a React-based framework for performant, content-driven static sites.', homepage: 'https://www.gatsbyjs.com/' },
  'react': { description: 'React is a component-based JavaScript library for building dynamic user interfaces.', homepage: 'https://react.dev/' },
  'nextjs': { description: 'Next.js is a React framework for hybrid static and server rendering with built-in routing.', homepage: 'https://nextjs.org/' },
  'remix': { description: 'Remix is a server-first React framework focused on resilient UX and web standards.', homepage: 'https://remix.run/' },
  'vue': { description: 'Vue.js is a progressive framework for building UIs with reactive data binding.', homepage: 'https://vuejs.org/' },
  'nuxt': { description: 'Nuxt is a Vue-powered meta-framework for SSR, static generation, and hybrid apps.', homepage: 'https://nuxt.com/' },
  'angular': { description: 'Angular is Google\'s TypeScript framework for large-scale enterprise applications.', homepage: 'https://angular.dev/' },
  'svelte': { description: 'Svelte compiles components into minimal JavaScript for highly performant apps.', homepage: 'https://svelte.dev/' },
  'astro': { description: 'Astro ships zero-JS-by-default static sites with optional island hydration.', homepage: 'https://astro.build/' },
  'preact': { description: 'Preact is a lightweight alternative to React with the same modern API surface.', homepage: 'https://preactjs.com/' },
  'ember': { description: 'Ember.js is a batteries-included framework with conventions for ambitious apps.', homepage: 'https://emberjs.com/' },
  'alpine': { description: 'Alpine.js offers declarative interactivity in HTML with a minimal footprint.', homepage: 'https://alpinejs.dev/' },
  'stimulus': { description: 'Stimulus enhances server-rendered HTML with modest JavaScript controllers.', homepage: 'https://stimulus.hotwired.dev/' },
  'backbone': { description: 'Backbone.js supplies models and routing for structuring classic web apps.', homepage: 'https://backbonejs.org/' },
  'jquery': { description: 'jQuery is a DOM utility library that simplifies events, Ajax, and traversal.', homepage: 'https://jquery.com/' },
  'tailwind': { description: 'Tailwind CSS provides utility classes for rapidly styling custom designs.', homepage: 'https://tailwindcss.com/' },
  'bootstrap': { description: 'Bootstrap is a responsive UI toolkit with components, grid, and utility classes.', homepage: 'https://getbootstrap.com/' },
  'bulma': { description: 'Bulma gives you a modern Flexbox-based CSS framework with ready-to-use components.', homepage: 'https://bulma.io/' },
  'foundation': { description: 'Foundation delivers enterprise-ready responsive grids, components, and accessibility helpers.', homepage: 'https://get.foundation/' },
  'semantic-ui': { description: 'Semantic UI provides human-friendly HTML with themed UI components.', homepage: 'https://semantic-ui.com/' },
  'uikit': { description: 'UIkit is a lightweight modular front-end framework for building fast, powerful web interfaces.', homepage: 'https://getuikit.com/' },
  'font-awesome': { description: 'Font Awesome ships scalable vector icons and social logos for web projects.', homepage: 'https://fontawesome.com/' },
  'animate-css': { description: 'Animate.css offers a library of ready-to-use CSS animations for web projects.', homepage: 'https://animate.style/' },
  'aos': { description: 'AOS (Animate On Scroll) triggers CSS-powered animations as elements enter the viewport.', homepage: 'https://michalsnik.github.io/aos/' },
  'slick-carousel': { description: 'Slick Carousel is a responsive jQuery slider with touch support.', homepage: 'https://kenwheeler.github.io/slick/' },
  'custom-coded': { description: 'We didn’t detect a popular CMS or builder—this site looks custom coded or uses a bespoke stack.', homepage: '' },
  'materialize': { description: 'Materialize CSS implements Google’s Material Design components for the web.', homepage: 'https://materializecss.com/' },
  'firebase': { description: 'Firebase Hosting serves static and dynamic content backed by Google’s infrastructure.', homepage: 'https://firebase.google.com/products/hosting' },
  'netlify': { description: 'Netlify automates builds, deploys, and serverless functions for Jamstack sites.', homepage: 'https://www.netlify.com/' },
  'cloudflare-pages': { description: 'Cloudflare Pages delivers fast static hosting with edge functions on Cloudflare’s network.', homepage: 'https://pages.cloudflare.com/' },
  'google-analytics': { description: 'Google Analytics tracks visitor behavior, conversions, and traffic sources.', homepage: 'https://analytics.google.com/analytics/web/' },
  'google-tag-manager': { description: 'Google Tag Manager manages marketing and analytics tags without code changes.', homepage: 'https://tagmanager.google.com/' },
  'google-ads': { description: 'Google Ads Conversion tags measure and optimize advertising performance.', homepage: 'https://ads.google.com/home/tools/conversion-tracking/' },
  'google-optimize': { description: 'Google Optimize runs basic A/B experiments and personalization for Google Analytics users.', homepage: 'https://marketingplatform.google.com/about/optimize/' },
  'facebook-pixel': { description: 'Meta Pixel measures ad conversions and retargeting across Facebook properties.', homepage: 'https://www.facebook.com/business/tools/meta-pixel' },
  'linkedin-insight': { description: 'LinkedIn Insight Tag powers conversion tracking and audience retargeting on LinkedIn.', homepage: 'https://www.linkedin.com/campaignmanager/insight-tag' },
  'tiktok-pixel': { description: 'TikTok Pixel tracks ad performance and optimizes campaigns on TikTok.', homepage: 'https://ads.tiktok.com/help/article?aid=100505' },
  'bing-uet': { description: 'Microsoft UET captures site actions to optimize Microsoft Advertising campaigns.', homepage: 'https://help.ads.microsoft.com/#apex/3/en/52070/0' },
  'twitter-pixel': { description: 'Twitter Pixel measures conversions and builds remarketing audiences for X ads.', homepage: 'https://business.twitter.com/en/help/campaign-measurement-and-analytics/conversion-tracking-for-websites.html' },
  'pinterest-tag': { description: 'Pinterest Tag tracks conversions and builds audiences for Pinterest ads.', homepage: 'https://help.pinterest.com/en/business/article/install-the-pinterest-tag' },
  'snapchat-pixel': { description: 'Snap Pixel helps advertisers measure and optimize Snapchat campaigns.', homepage: 'https://forbusiness.snapchat.com/pixel' },
  'hotjar': { description: 'Hotjar captures heatmaps and session recordings for UX research.', homepage: 'https://www.hotjar.com/' },
  'segment': { description: 'Segment is a customer data platform that routes events to analytics and marketing tools.', homepage: 'https://segment.com/' },
  'mixpanel': { description: 'Mixpanel delivers product analytics with cohorts, funnels, and retention tracking.', homepage: 'https://mixpanel.com/' },
  'amplitude': { description: 'Amplitude offers product intelligence for growth and engagement analytics.', homepage: 'https://amplitude.com/' },
  'fullstory': { description: 'FullStory records sessions and surfaces experience insights with AI-assisted analysis.', homepage: 'https://www.fullstory.com/' },
  'heap': { description: 'Heap auto-captures user interactions to analyze journeys without tagging.', homepage: 'https://heap.io/' },
  'plausible': { description: 'Plausible provides lightweight, privacy-friendly web analytics.', homepage: 'https://plausible.io/' },
  'fathom': { description: 'Fathom Analytics delivers simple, privacy-focused traffic insights.', homepage: 'https://usefathom.com/' },
  'matomo': { description: 'Matomo is an open-source analytics platform you can self-host for full privacy control.', homepage: 'https://matomo.org/' },
  'yandex-metrica': { description: 'Yandex Metrica offers free analytics with session replay and heatmaps.', homepage: 'https://metrica.yandex.com/' },
  'ms-clarity': { description: 'Microsoft Clarity records sessions and heatmaps to diagnose usability issues.', homepage: 'https://clarity.microsoft.com/' },
  'crazy-egg': { description: 'Crazy Egg visualizes user engagement with heatmaps and scroll maps.', homepage: 'https://www.crazyegg.com/' },
  'lucky-orange': { description: 'Lucky Orange provides live chat, session recordings, and conversion funnels.', homepage: 'https://www.luckyorange.com/' },
  'mouseflow': { description: 'Mouseflow delivers heatmaps, recordings, and form analytics for UX teams.', homepage: 'https://mouseflow.com/' },
  'optimizely': { description: 'Optimizely runs experiments and personalization across web and feature flags.', homepage: 'https://www.optimizely.com/' },
  'vwo': { description: 'VWO is an experimentation platform combining A/B testing, personalization, and heatmaps.', homepage: 'https://vwo.com/' },
  'snowplow': { description: 'Snowplow is a behavioral data platform that collects event-level analytics.', homepage: 'https://snowplow.io/' },
  'adobe-analytics': { description: 'Adobe Analytics delivers enterprise-grade digital intelligence and reporting.', homepage: 'https://business.adobe.com/products/analytics/adobe-analytics.html' },
  'hubspot-analytics': { description: 'HubSpot Tracking connects contacts, automation, and analytics in the HubSpot CRM.', homepage: 'https://www.hubspot.com/' },
  'intercom': { description: 'Intercom combines chat, bots, and customer messaging for support and marketing.', homepage: 'https://www.intercom.com/' },
  'drift': { description: 'Drift offers conversational marketing and sales chatbots for B2B teams.', homepage: 'https://www.drift.com/' },
  'crisp': { description: 'Crisp provides omnichannel live chat and automation for support teams.', homepage: 'https://crisp.chat/en/' },
  'klaviyo': { description: 'Klaviyo is an ecommerce-focused email and SMS marketing automation platform.', homepage: 'https://www.klaviyo.com/' },
  'mailchimp': { description: 'Mailchimp offers email marketing, automation, and audience management tools.', homepage: 'https://mailchimp.com/' },
  'pardot': { description: 'Pardot (Marketing Cloud Account Engagement) automates B2B marketing journeys.', homepage: 'https://www.salesforce.com/products/marketing-cloud/marketing-automation/' },
  'marketo': { description: 'Marketo Engage orchestrates cross-channel marketing automation and lead scoring.', homepage: 'https://www.adobe.com/marketing/marketo.html' },
  'salesforce-livechat': { description: 'Salesforce Live Agent embeds service chat within Salesforce Service Cloud.', homepage: 'https://www.salesforce.com/products/service-cloud/features/live-agent/' },
  'adroll': { description: 'AdRoll provides retargeting and growth marketing for DTC brands.', homepage: 'https://www.adroll.com/' },
  'quantcast': { description: 'Quantcast delivers advertising insights and real-time audience measurement.', homepage: 'https://www.quantcast.com/' }
};

  const resolveUrl = (value) => {
    if (!value) {
      return '';
    }
    try {
      return new URL(value, location.href).href;
    } catch (_) {
      return '';
    }
  };

  const simpleIcon = (slug, color) => {
    if (!slug) {
      return '';
    }
    return `https://cdn.simpleicons.org/${slug}${color ? '/' + color : ''}`;
  };

  const isWordPress = () => {
    const metaSignal = metaKeyContains('generator', 'wordpress');
    const pathSignals = [
      /\/wp-content\//.test(html),
      /\/wp-includes\//.test(html),
      /\bwp-json\b/.test(html),
      hasScript('wp-embed'),
      hasLink('wp-content/themes')
    ];
    const pathMatches = pathSignals.filter(Boolean).length;
    if (metaSignal && pathMatches >= 1) {
      return true;
    }
    if (!metaSignal && pathMatches >= 2) {
      return true;
    }
    return false;
  };

  const detectors = [
    // Core CMS & commerce
    {
      id: 'wordpress',
      name: 'WordPress',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('wordpress', '21759B'),
      test: () => isWordPress()
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('woocommerce', '96588A'),
      test: () =>
        isWordPress() &&
        (hasHtml('woocommerce') || hasHtml('wc-add-to-cart') || hasScript('woocommerce_params'))
    },
    {
      id: 'elementor',
      name: 'Elementor',
      type: 'tech',
      category: 'Site Builders',
      icon: simpleIcon('elementor', '92003B'),
      test: () => hasHtml('elementor-') || hasScript('elementor')
    },
    {
      id: 'shopify',
      name: 'Shopify',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('shopify', '7AB55C'),
      test: () =>
        typeof window.Shopify !== 'undefined' ||
        hasScript('cdn.shopify.com') ||
        hasHtml('myshopify.com') ||
        hasMeta('shopify')
    },
    {
      id: 'shopify-hydrogen',
      name: 'Shopify Hydrogen',
      type: 'tech',
      category: 'Site Builders',
      icon: simpleIcon('shopify', '7AB55C'),
      test: () => hasScript('hydrogen') || hasHtml('data-hydrogen')
    },
    {
      id: 'webflow',
      name: 'Webflow',
      type: 'tech',
      category: 'Site Builders',
      icon: simpleIcon('webflow', '146EF5'),
      test: () =>
        metaKeyContains('generator', 'webflow') ||
        hasMeta('webflow') ||
        hasHtml('data-wf-page') ||
        hasScript('webflow.js')
    },
    {
      id: 'framer',
      name: 'Framer',
      type: 'tech',
      category: 'Site Builders',
      icon: simpleIcon('framer', '0055FF'),
      test: () =>
        hasScript('framerstatic.com') ||
        hasScript('framer.com') ||
        hasHtml('data-framer-site')
    },
    {
      id: 'squarespace',
      name: 'Squarespace',
      type: 'tech',
      category: 'Site Builders',
      icon: simpleIcon('squarespace', '000000'),
      test: () =>
        hasMeta('squarespace') ||
        hasScript('static.squarespace.com')
    },
    {
      id: 'wix',
      name: 'Wix',
      type: 'tech',
      category: 'Site Builders',
      icon: simpleIcon('wix', '0C6CAB'),
      test: () =>
        hasScript('wixstatic.com') ||
        hasHtml('wixsite.com') ||
        typeof window.wixBiSession !== 'undefined'
    },
    {
      id: 'bigcommerce',
      name: 'BigCommerce',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('bigcommerce', '121117'),
      test: () =>
        hasScript('bigcommerce') ||
        hasHtml('cdn.bcapp') ||
        hasHtml('bc-sf-filter')
    },
    {
      id: 'magento',
      name: 'Magento',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('magento', 'EE672F'),
      test: () =>
        hasMeta('magento') ||
        hasHtml('mage/requirejs') ||
        hasScript('mage/requirejs')
    },
    {
      id: 'drupal',
      name: 'Drupal',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('drupal', '0678BE'),
      test: () =>
        hasMeta('drupal') ||
        hasHtml('drupal-settings-json') ||
        typeof window.Drupal !== 'undefined'
    },
    {
      id: 'joomla',
      name: 'Joomla',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('joomla', '5091CD'),
      test: () =>
        hasMeta('joomla') ||
        hasScript('joomla') ||
        hasHtml('data-joomla')
    },
    {
      id: 'ghost',
      name: 'Ghost',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('ghost', '15171A'),
      test: () => hasMeta('ghost') || hasHtml('data-ghost')
    },
    {
      id: 'hubspot-cms',
      name: 'HubSpot CMS',
      type: 'tech',
      category: 'CMS & Commerce',
      icon: simpleIcon('hubspot', 'FF7A59'),
      test: () =>
        hasMeta('hubspot') &&
        (hasScript('hsforms') || hasScript('hubspot'))
    },
    {
      id: 'hugo',
      name: 'Hugo',
      type: 'tech',
      category: 'Static Site Generators',
      icon: simpleIcon('hugo', 'FF4088'),
      test: () => hasMeta('hugo') || hasScript('hugo')
    },
    {
      id: 'jekyll',
      name: 'Jekyll',
      type: 'tech',
      category: 'Static Site Generators',
      icon: simpleIcon('jekyll', 'CC0000'),
      test: () => hasMeta('jekyll')
    },
    {
      id: 'eleventy',
      name: 'Eleventy',
      type: 'tech',
      category: 'Static Site Generators',
      icon: simpleIcon('eleventy', '222222'),
      test: () => hasHtml('eleventy-injected') || hasScript('eleventy')
    },
    {
      id: 'gatsby',
      name: 'Gatsby',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('gatsby', '663399'),
      test: () => hasMeta('gatsby') || hasScript('gatsby')
    },
    {
      id: 'react',
      name: 'React',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('react', '61DAFB'),
      test: () => {
        const reactRoot = !!document.querySelector('[data-reactroot], [data-reactid]');
        const reactHook = typeof window.__REACT_DEVTOOLS_GLOBAL_HOOK__ !== 'undefined';
        const reactGlobal = typeof window.React !== 'undefined' || typeof window.ReactDOM !== 'undefined';
        const reactScript = (scriptSrcs || []).some((src) => {
          const lower = (src || '').toLowerCase();
          return (
            /react(?:-dom)?(?:\.production|\.development)?(?:\.min)?\.js/.test(lower) ||
            /\/react(?:-dom)?\//.test(lower)
          );
        });
        const inlineReact =
          hasScript('react-dom.production.min') ||
          hasScript('react-dom.development') ||
          hasScript('react-dom.min.js');
        const scriptSignal = reactScript || inlineReact;
        if (reactRoot || reactHook) {
          return true;
        }
        if (reactGlobal && scriptSignal) {
          return true;
        }
        return reactRoot && scriptSignal;
      }
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('nextdotjs', '000000'),
      test: () => typeof window.__NEXT_DATA__ !== 'undefined' || hasHtml('next-route-announcer')
    },
    {
      id: 'remix',
      name: 'Remix',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: '',
      test: () => hasHtml('__remixcontext') || hasScript('remix.run')
    },
    {
      id: 'vue',
      name: 'Vue.js',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('vuedotjs', '41B883'),
      test: () =>
        !!window.__VUE_DEVTOOLS_GLOBAL_HOOK__ ||
        !!document.querySelector('[data-v-app], [data-v-]') ||
        hasScript('vue.runtime') ||
        hasScript('vue.js')
    },
    {
      id: 'nuxt',
      name: 'Nuxt.js',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('nuxtdotjs', '00DC82'),
      test: () => typeof window.__NUXT__ !== 'undefined' || hasMeta('nuxt')
    },
    {
      id: 'angular',
      name: 'Angular',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('angular', 'DD0031'),
      test: () =>
        !!window.ng ||
        !!document.querySelector('[ng-version], [ng-app], [ng-controller]')
    },
    {
      id: 'svelte',
      name: 'Svelte',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('svelte', 'FF3E00'),
      test: () =>
        !!document.querySelector('[class*="svelte-"]') ||
        hasScript('svelte')
    },
    {
      id: 'astro',
      name: 'Astro',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('astro', 'BC52EE'),
      test: () =>
        hasHtml('astro-island') ||
        hasScript('astro/client') ||
        hasMeta('astro')
    },
    {
      id: 'preact',
      name: 'Preact',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('preact', '673AB8'),
      test: () => typeof window.preact !== 'undefined' || hasScript('preact')
    },
    {
      id: 'ember',
      name: 'Ember.js',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('emberdotjs', 'E04E39'),
      test: () => typeof window.Ember !== 'undefined'
    },
    {
      id: 'alpine',
      name: 'Alpine.js',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: '',
      test: () => !!document.querySelector('[x-data]')
    },
    {
      id: 'stimulus',
      name: 'Stimulus',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: '',
      test: () =>
        !!document.querySelector('[data-controller]') &&
        hasScript('stimulus')
    },
    {
      id: 'backbone',
      name: 'Backbone.js',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('backbonedotjs', '0071B5'),
      test: () => typeof window.Backbone !== 'undefined'
    },
    {
      id: 'jquery',
      name: 'jQuery',
      type: 'tech',
      category: 'Frontend Frameworks',
      icon: simpleIcon('jquery', '0769AD'),
      test: () =>
        typeof window.jQuery !== 'undefined' ||
        hasScript('jquery')
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      type: 'tech',
      category: 'UI Libraries',
      icon: simpleIcon('tailwindcss', '38BDF8'),
      test: () =>
        hasScript('tailwindcss') ||
        hasLink('tailwind') ||
        hasBody('class="bg-') ||
        hasBody('class="text-')
    },
    {
      id: 'bootstrap',
      name: 'Bootstrap',
      type: 'tech',
      category: 'UI Libraries',
      icon: simpleIcon('bootstrap', '7952B3'),
      test: () => {
        if (
          hasLink('bootstrap') ||
          hasScript('bootstrap.min.js') ||
          hasHtml('data-bs-toggle')
        ) {
          return true;
        }
        const classSignals = [
          /class="[^"]*col-(?:xs|sm|md|lg|xl)-\d/.test(html),
          hasHtml('class="container'),
          hasHtml('class="row'),
          hasHtml('class="btn btn-'),
          hasHtml('data-bs-target')
        ];
        return classSignals.filter(Boolean).length >= 2;
      }
    },
    {
      id: 'font-awesome',
      name: 'Font Awesome',
      type: 'tech',
      category: 'UI Libraries',
      icon: simpleIcon('fontawesome', '538DD7'),
      test: () =>
        hasLink('fontawesome') ||
        hasScript('kit.fontawesome.com') ||
        hasHtml('fa fa-') ||
        hasHtml('fa-solid') ||
        hasHtml('fab fa-')
    },
    {
      id: 'bulma',
      name: 'Bulma',
      type: 'tech',
      category: 'UI Libraries',
      icon: simpleIcon('bulma', '00D1B2'),
      test: () =>
        hasLink('bulma') ||
        hasHtml('class="hero is-') ||
        hasHtml('class="columns')
    },
    {
      id: 'foundation',
      name: 'Foundation',
      type: 'tech',
      category: 'UI Libraries',
      icon: simpleIcon('foundation', '0A0A0A'),
      test: () =>
        hasLink('foundation.css') ||
        hasScript('foundation.min.js') ||
        hasHtml('data-equalizer') ||
        hasHtml('class="grid-x')
    },
    {
      id: 'semantic-ui',
      name: 'Semantic UI',
      type: 'tech',
      category: 'UI Libraries',
      icon: simpleIcon('semanticuireact', '35BDB2'),
      test: () =>
        hasLink('semantic.min.css') ||
        hasScript('semantic.min.js') ||
        hasHtml('class="ui ')
    },
    {
      id: 'uikit',
      name: 'UIkit',
      type: 'tech',
      category: 'UI Libraries',
      icon: simpleIcon('uikit', '2396F3'),
      test: () =>
        hasLink('uikit.min.css') ||
        hasScript('uikit.min.js') ||
        hasHtml('uk-')
    },
    {
      id: 'animate-css',
      name: 'Animate.css',
      type: 'tech',
      category: 'Animations',
      icon: '',
      test: () =>
        hasLink('animate.css') ||
        hasHtml('animate__animated')
    },
    {
      id: 'aos',
      name: 'AOS',
      type: 'tech',
      category: 'Animations',
      icon: '',
      test: () =>
        hasScript('aos.js') ||
        hasHtml('data-aos=')
    },
    {
      id: 'slick-carousel',
      name: 'Slick Carousel',
      type: 'tech',
      category: 'UI Libraries',
      icon: '',
      test: () =>
        hasScript('slick.min.js') ||
        hasHtml('slick-slider')
    },
    {
      id: 'materialize',
      name: 'Materialize CSS',
      type: 'tech',
      category: 'UI Libraries',
      icon: '',
      test: () => hasLink('materialize') || hasScript('materialize')
    },
    {
      id: 'firebase',
      name: 'Firebase Hosting',
      type: 'tech',
      category: 'Hosting & Infrastructure',
      icon: simpleIcon('firebase', 'FFCA28'),
      test: () => hasScript('__/firebase') || hasScript('firebase-app.js')
    },
    {
      id: 'netlify',
      name: 'Netlify',
      type: 'tech',
      category: 'Hosting & Infrastructure',
      icon: simpleIcon('netlify', '00C7B7'),
      test: () =>
        hasHtml('netlify.app') ||
        hasScript('netlify-identity-widget')
    },
    {
      id: 'cloudflare-pages',
      name: 'Cloudflare Pages',
      type: 'tech',
      category: 'Hosting & Infrastructure',
      icon: simpleIcon('cloudflare', 'F38020'),
      test: () => hasHtml('cdn.cloudflare') && hasHtml('cf-beacon')
    },
    // Analytics & tracking
    {
      id: 'google-analytics',
      name: 'Google Analytics',
      type: 'analytics',
      category: 'Analytics',
      icon: simpleIcon('googleanalytics', 'E37400'),
      test: () =>
        typeof window.ga !== 'undefined' ||
        typeof window.gtag !== 'undefined' ||
        hasScript('google-analytics.com/analytics.js') ||
        hasScript('googletagmanager.com/gtag/js')
    },
    {
      id: 'google-tag-manager',
      name: 'Google Tag Manager',
      type: 'analytics',
      category: 'Analytics',
      icon: simpleIcon('googletagmanager', '246FDB'),
      test: () =>
        typeof window.dataLayer !== 'undefined' &&
        hasScript('googletagmanager.com/gtm.js')
    },
    {
      id: 'google-ads',
      name: 'Google Ads / Conversion',
      type: 'analytics',
      category: 'Advertising',
      icon: simpleIcon('googleads', '4285F4'),
      test: () => hasScript('googletagmanager.com/gtag/js?id=aw-') || hasScript('googleadservices.com')
    },
    {
      id: 'google-optimize',
      name: 'Google Optimize',
      type: 'analytics',
      category: 'Experimentation',
      icon: '',
      test: () => hasScript('optimize.js') || hasScript('optimize.google.com')
    },
    {
      id: 'facebook-pixel',
      name: 'Meta Pixel',
      type: 'analytics',
      category: 'Advertising',
      icon: simpleIcon('meta', '4267B2'),
      test: () =>
        typeof window.fbq !== 'undefined' ||
        hasScript('connect.facebook.net/en_us/fbevents.js')
    },
    {
      id: 'linkedin-insight',
      name: 'LinkedIn Insight',
      type: 'analytics',
      category: 'Advertising',
      icon: simpleIcon('linkedin', '0A66C2'),
      test: () => hasScript('snap.licdn.com')
    },
    {
      id: 'tiktok-pixel',
      name: 'TikTok Pixel',
      type: 'analytics',
      category: 'Advertising',
      icon: simpleIcon('tiktok', '000000'),
      test: () => hasScript('analytics.tiktok.com') || typeof window.ttq !== 'undefined'
    },
    {
      id: 'bing-uet',
      name: 'Microsoft Advertising (UET)',
      type: 'analytics',
      category: 'Advertising',
      icon: simpleIcon('microsoft', '737373'),
      test: () => hasScript('bat.bing.com') || typeof window.uetq !== 'undefined'
    },
    {
      id: 'twitter-pixel',
      name: 'Twitter Pixel',
      type: 'analytics',
      category: 'Advertising',
      icon: simpleIcon('x', '000000'),
      test: () => hasScript('static.ads-twitter.com')
    },
    {
      id: 'pinterest-tag',
      name: 'Pinterest Tag',
      type: 'analytics',
      category: 'Advertising',
      icon: simpleIcon('pinterest', 'E60023'),
      test: () => hasScript('assets.pinterest.com') || typeof window.pintrk !== 'undefined'
    },
    {
      id: 'snapchat-pixel',
      name: 'Snap Pixel',
      type: 'analytics',
      category: 'Advertising',
      icon: simpleIcon('snapchat', 'FFFC00'),
      test: () => hasScript('sc-static.net')
    },
    {
      id: 'hotjar',
      name: 'Hotjar',
      type: 'analytics',
      category: 'Experience',
      icon: simpleIcon('hotjar', 'F96753'),
      test: () => typeof window.hj !== 'undefined' || hasScript('static.hotjar.com')
    },
    {
      id: 'segment',
      name: 'Segment',
      type: 'analytics',
      category: 'Customer Data',
      icon: simpleIcon('segment', '2CBE4E'),
      test: () => typeof window.analytics !== 'undefined' || hasScript('cdn.segment.com')
    },
    {
      id: 'mixpanel',
      name: 'Mixpanel',
      type: 'analytics',
      category: 'Product Analytics',
      icon: simpleIcon('mixpanel', '7856FF'),
      test: () => typeof window.mixpanel !== 'undefined' || hasScript('mixpanel')
    },
    {
      id: 'amplitude',
      name: 'Amplitude',
      type: 'analytics',
      category: 'Product Analytics',
      icon: simpleIcon('amplitude', '005AF0'),
      test: () => typeof window.amplitude !== 'undefined' || hasScript('amplitude.com')
    },
    {
      id: 'fullstory',
      name: 'FullStory',
      type: 'analytics',
      category: 'Experience',
      icon: simpleIcon('fullstory', 'FF4465'),
      test: () => typeof window.FS !== 'undefined' || hasScript('fullstory.com')
    },
    {
      id: 'heap',
      name: 'Heap Analytics',
      type: 'analytics',
      category: 'Product Analytics',
      icon: simpleIcon('heap', '101357'),
      test: () => typeof window.heap !== 'undefined' || hasScript('cdn.heapanalytics.com')
    },
    {
      id: 'plausible',
      name: 'Plausible',
      type: 'analytics',
      category: 'Privacy-first Analytics',
      icon: simpleIcon('plausibleanalytics', '5850EC'),
      test: () => hasScript('plausible.io') || hasScript('plausible.js')
    },
    {
      id: 'fathom',
      name: 'Fathom Analytics',
      type: 'analytics',
      category: 'Privacy-first Analytics',
      icon: simpleIcon('fathom', '574FEB'),
      test: () => hasScript('cdn.usefathom.com')
    },
    {
      id: 'matomo',
      name: 'Matomo',
      type: 'analytics',
      category: 'Analytics',
      icon: simpleIcon('matomo', '3152A0'),
      test: () => typeof window._paq !== 'undefined' || hasScript('matomo.js')
    },
    {
      id: 'yandex-metrica',
      name: 'Yandex Metrica',
      type: 'analytics',
      category: 'Analytics',
      icon: simpleIcon('yandex', 'FF0000'),
      test: () => hasScript('mc.yandex.ru') || typeof window.ym !== 'undefined'
    },
    {
      id: 'ms-clarity',
      name: 'Microsoft Clarity',
      type: 'analytics',
      category: 'Experience',
      icon: simpleIcon('microsoft', '0078D4'),
      test: () => typeof window.clarity !== 'undefined' || hasScript('clarity.ms')
    },
    {
      id: 'crazy-egg',
      name: 'Crazy Egg',
      type: 'analytics',
      category: 'Experience',
      icon: '',
      test: () => hasScript('script.crazyegg.com')
    },
    {
      id: 'lucky-orange',
      name: 'Lucky Orange',
      type: 'analytics',
      category: 'Experience',
      icon: '',
      test: () => hasScript('luckyorange.com')
    },
    {
      id: 'mouseflow',
      name: 'Mouseflow',
      type: 'analytics',
      category: 'Experience',
      icon: '',
      test: () => hasScript('mouseflow.com')
    },
    {
      id: 'optimizely',
      name: 'Optimizely',
      type: 'analytics',
      category: 'Experimentation',
      icon: simpleIcon('optimizely', '3066BE'),
      test: () => hasScript('optimizely') || typeof window.optimizely !== 'undefined'
    },
    {
      id: 'vwo',
      name: 'VWO',
      type: 'analytics',
      category: 'Experimentation',
      icon: '',
      test: () => hasScript('visualwebsiteoptimizer') || typeof window._vwo_code !== 'undefined'
    },
    {
      id: 'snowplow',
      name: 'Snowplow',
      type: 'analytics',
      category: 'Analytics',
      icon: simpleIcon('snowplowanalytics', '3F4F75'),
      test: () => hasScript('snowplow') || typeof window._sp_ !== 'undefined'
    },
    {
      id: 'adobe-analytics',
      name: 'Adobe Analytics',
      type: 'analytics',
      category: 'Enterprise Analytics',
      icon: simpleIcon('adobe', 'FF0000'),
      test: () => hasScript('omtrdc.net') || hasScript('adobeanalytics')
    },
    // Marketing & personalization
    {
      id: 'hubspot-analytics',
      name: 'HubSpot Tracking',
      type: 'marketing',
      category: 'CRM & Automation',
      icon: simpleIcon('hubspot', 'FF7A59'),
      test: () => hasScript('js.hs-scripts.com') || hasScript('hs-scripts')
    },
    {
      id: 'intercom',
      name: 'Intercom',
      type: 'marketing',
      category: 'Chat & Support',
      icon: simpleIcon('intercom', '1F8DED'),
      test: () => typeof window.Intercom !== 'undefined' || hasScript('intercom')
    },
    {
      id: 'drift',
      name: 'Drift',
      type: 'marketing',
      category: 'Chat & Support',
      icon: '',
      test: () => typeof window.drift !== 'undefined' || hasScript('driftt')
    },
    {
      id: 'crisp',
      name: 'Crisp',
      type: 'marketing',
      category: 'Chat & Support',
      icon: '',
      test: () => typeof window.$crisp !== 'undefined' || hasScript('crisp.chat')
    },
    {
      id: 'klaviyo',
      name: 'Klaviyo',
      type: 'marketing',
      category: 'CRM & Automation',
      icon: simpleIcon('klaviyo', '0E6A56'),
      test: () => hasScript('klaviyo') || typeof window._learnq !== 'undefined'
    },
    {
      id: 'mailchimp',
      name: 'Mailchimp',
      type: 'marketing',
      category: 'CRM & Automation',
      icon: simpleIcon('mailchimp', 'FFE01B'),
      test: () => hasScript('chimpstatic.com') || hasScript('list-manage.com')
    },
    {
      id: 'pardot',
      name: 'Pardot',
      type: 'marketing',
      category: 'CRM & Automation',
      icon: '',
      test: () => hasScript('pardot.com') || hasScript('pi.pardot.com')
    },
    {
      id: 'marketo',
      name: 'Marketo',
      type: 'marketing',
      category: 'CRM & Automation',
      icon: simpleIcon('marketo', '5C4C9F'),
      test: () => hasScript('marketo.com') || hasScript('mktoresp.com')
    },
    {
      id: 'salesforce-livechat',
      name: 'Salesforce Live Chat',
      type: 'marketing',
      category: 'Chat & Support',
      icon: simpleIcon('salesforce', '00A1E0'),
      test: () => hasScript('salesforceliveagent.com')
    },
    {
      id: 'adroll',
      name: 'AdRoll',
      type: 'marketing',
      category: 'Advertising',
      icon: '',
      test: () => hasScript('adroll.com') || hasScript('adrollgroup')
    },
    {
      id: 'quantcast',
      name: 'Quantcast',
      type: 'marketing',
      category: 'Advertising',
      icon: simpleIcon('quantcast', '262223'),
      test: () => hasScript('quantserve.com')
    }
  ];

  const found = [];
  for (const detector of detectors) {
    try {
      if (detector.test()) {
        const info = TECHNOLOGY_INFO[detector.id] || {};
        found.push({
          id: detector.id,
          name: detector.name,
          category: detector.category,
          icon: detector.icon || '',
          type: detector.type,
          description: info.description || '',
          homepage: info.homepage || ''
        });
      }
    } catch (_) {
      // Ignore detector errors.
    }
  }

  const techCategoryMap = {};
  const analyticsResults = [];
  const marketingResults = [];

  for (const item of found) {
    if (item.type === 'analytics') {
      analyticsResults.push(item);
    } else if (item.type === 'marketing') {
      marketingResults.push(item);
    } else {
      const cat = item.category || 'General';
      if (!techCategoryMap[cat]) {
        techCategoryMap[cat] = [];
      }
      techCategoryMap[cat].push(item);
    }
  }

  const techSections = Object.keys(techCategoryMap)
    .sort((a, b) => a.localeCompare(b))
    .map((category) => ({
      name: category,
      items: techCategoryMap[category].sort((a, b) => a.name.localeCompare(b.name))
    }));

  if (techSections.length === 0) {
    techSections.push({
      name: 'General',
      items: [{ id: 'custom-coded', name: 'Custom Coded Website', icon: '', category: 'General' }]
    });
  }

  const analytics = analyticsResults.sort((a, b) => a.name.localeCompare(b.name));
  const marketing = marketingResults.sort((a, b) => a.name.localeCompare(b.name));

  const favicons = Array.from(
    new Set(
      Array.from(document.querySelectorAll('link[rel*="icon"]') || [])
        .map((link) => link.getAttribute('href') || '')
        .map((href) => {
          try {
            return new URL(href, location.href).href;
          } catch (_) {
            return '';
          }
        })
        .filter(Boolean)
    )
  ).slice(0, 10);

  if (!favicons.length) {
    try {
      favicons.push(new URL('/favicon.ico', location.origin).href);
    } catch (_) {
      // Ignore favicon errors.
    }
  }

  const cookieList = (document.cookie || '')
    .split(';')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [name, ...rest] = entry.split('=');
      return { name, value: rest.join('=') };
    })
    .slice(0, 30);

  const scriptHostCounts = {};
  for (const src of scriptSrcs) {
    try {
      const host = new URL(src, location.href).hostname;
      if (!host) {
        continue;
      }
      scriptHostCounts[host] = (scriptHostCounts[host] || 0) + 1;
    } catch (_) {
      // Ignore malformed script URLs.
    }
  }

  const scripts = Object.entries(scriptHostCounts)
    .sort((a, b) => {
      if (b[1] === a[1]) {
        return a[0].localeCompare(b[0]);
      }
      return b[1] - a[1];
    })
    .slice(0, 30)
    .map(([host, count]) => ({ host, count }));

  const socialPreview = (() => {
    const title = getMeta('og:title', 'twitter:title') || document.title || '';
    const description =
      getMeta('og:description', 'twitter:description', 'description') ||
      '';
    const image = resolveUrl(getMeta('og:image', 'twitter:image', 'twitter:image:src'));
    const siteName = getMeta('og:site_name', 'twitter:site');
    return {
      title: title.trim(),
      description: description.trim(),
      image,
      siteName: siteName.trim()
    };
  })();

  const sitemap = await gatherSitemap();
  const hosting = await gatherHostingInfo();
  const socialProfiles = extractSocialProfiles();
  const links = extractLinks();


  return {
    host: location.hostname,
    title: document.title,
    favicons,
    techSections,
    analytics,
    marketing,
    scripts,
    cookies: cookieList,
    socialPreview,
    sitemap,
    hosting,
    socialProfiles,
    links
  };
  async function gatherSitemap() {
    const urlLimit = 200;
    const maxDepth = 3;
    const seenUrls = new Set();
    const visitedSitemaps = new Set();
    const origin = location.origin;
    const candidates = new Set();

    const sitemapLink = document.querySelector('link[rel="sitemap"]')?.href;
    if (sitemapLink) {
      try {
        candidates.add(new URL(sitemapLink, location.href).href);
      } catch (_) {
        // Ignore malformed sitemap link.
      }
    }

    candidates.add(new URL('/sitemap.xml', origin).href);
    candidates.add(new URL('/sitemap_index.xml', origin).href);
    candidates.add(new URL('/sitemap.txt', origin).href);

    for (const candidate of candidates) {
      if (seenUrls.size >= urlLimit) {
        break;
      }
      await collectFromSitemap(candidate, 0);
    }

    if (!seenUrls.size) {
      return null;
    }

    const urls = Array.from(seenUrls).slice(0, urlLimit);
    const tree = buildSitemapTree(urls);
    return {
      totalUrls: urls.length,
      tree
    };

    async function collectFromSitemap(url, depth) {
      if (!url || visitedSitemaps.has(url) || depth > maxDepth || seenUrls.size >= urlLimit) {
        return;
      }

      visitedSitemaps.add(url);

      let response;
      try {
        response = await fetch(url, { credentials: 'omit' });
      } catch (_) {
        return;
      }

      if (!response || !response.ok) {
        return;
      }

      let text;
      try {
        text = await response.text();
      } catch (_) {
        return;
      }

      if (!text) {
        return;
      }

      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'application/xml');
      const isXml = !doc.querySelector('parsererror');

      if (isXml && doc.querySelector('urlset')) {
        const locs = doc.querySelectorAll('url > loc');
        for (const loc of locs) {
          if (seenUrls.size >= urlLimit) {
            break;
          }
          addUrl(loc.textContent || '');
        }
      } else if (isXml && doc.querySelector('sitemapindex')) {
        const locs = Array.from(doc.querySelectorAll('sitemap > loc')).slice(0, 10);
        for (const loc of locs) {
          if (seenUrls.size >= urlLimit) {
            break;
          }
          const child = loc.textContent || '';
          if (!child) {
            continue;
          }
          try {
            const nextUrl = new URL(child, url).href;
            await collectFromSitemap(nextUrl, depth + 1);
          } catch (_) {
            // Ignore malformed child sitemap
          }
        }
      } else {
        const lines = text.split(/\r?\n/);
        for (const line of lines) {
          if (seenUrls.size >= urlLimit) {
            break;
          }
          addUrl(line.trim());
        }
      }
    }

    function addUrl(raw) {
      if (!raw) {
        return;
      }
      try {
        const absolute = new URL(raw, origin).href;
        const urlObj = new URL(absolute);
        if (urlObj.hostname !== location.hostname) {
          return;
        }
        if (seenUrls.size >= urlLimit) {
          return;
        }
        seenUrls.add(urlObj.href);
      } catch (_) {
        // Ignore malformed URLs
      }
    }
  }

  function buildSitemapTree(urls) {
    const root = createNode('/', '/', `${location.origin}/`);

    for (const urlString of urls) {
      let urlObj;
      try {
        urlObj = new URL(urlString, location.origin);
      } catch (_) {
        continue;
      }

      if (urlObj.hostname !== location.hostname) {
        continue;
      }

      const segments = urlObj.pathname.split('/').filter(Boolean);
      let node = root;
      node.count += 1;

      if (!segments.length) {
        let child = node.childrenMap.get('/');
        if (!child) {
          child = createNode('/', '/', urlObj.href);
          node.childrenMap.set('/', child);
        }
        child.count += 1;
        child.url = urlObj.href;
        continue;
      }

      for (let i = 0; i < segments.length; i += 1) {
        const segment = segments[i] || '/';
        const pathPart = `/${segments.slice(0, i + 1).join('/')}`;
        let child = node.childrenMap.get(segment);
        if (!child) {
          child = createNode(segment, pathPart, urlObj.href);
          node.childrenMap.set(segment, child);
        }
        child.count += 1;
        if (i === segments.length - 1) {
          child.url = urlObj.href;
        }
        node = child;
      }
    }

    return mapNode(root);

    function createNode(name, path, url) {
      return {
        name,
        path,
        url: url || '',
        count: 0,
        childrenMap: new Map()
      };
    }

    function mapNode(node) {
      const children = Array.from(node.childrenMap.values())
        .sort((a, b) => {
          if (b.count === a.count) {
            return a.name.localeCompare(b.name);
          }
          return b.count - a.count;
        })
        .map(mapNode);

      return {
        name: node.name,
        fullPath: node.path || '/',
        url: node.url,
        count: node.count,
        children
      };
    }
  }

  function extractSocialProfiles() {
    const anchors = Array.from(document.querySelectorAll('a[href]') || []);
    const profiles = [];
    const seenHosts = new Set();

    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') || '';
      const url = resolveUrl(href);
      if (!url) {
        continue;
      }
      let matchInfo = null;
      for (const entry of SOCIAL_HOST_MAP) {
        if (url.includes(entry.match)) {
          matchInfo = entry;
          break;
        }
      }
      if (!matchInfo) {
        continue;
      }
      let hostKey;
      try {
        hostKey = `${matchInfo.id}-${new URL(url).hostname}`;
      } catch (_) {
        hostKey = `${matchInfo.id}-${url}`;
      }
      if (seenHosts.has(hostKey)) {
        continue;
      }
      seenHosts.add(hostKey);
      profiles.push({
        id: matchInfo.id,
        name: matchInfo.name,
        url
      });
      if (profiles.length >= 12) {
        break;
      }
    }

    return profiles;
  }

  function extractLinks() {
    const anchors = Array.from(document.querySelectorAll('a[href]') || []);
    const internal = [];
    const external = [];
    const internalSet = new Set();
    const externalSet = new Set();

    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') || '';
      const urlStr = resolveUrl(href);
      if (!urlStr) {
        continue;
      }
      let urlObj;
      try {
        urlObj = new URL(urlStr, location.href);
      } catch (_) {
        continue;
      }
      const text = (anchor.textContent || '').trim().replace(/\s+/g, ' ');
      const entry = {
        url: urlObj.href,
        text: text || urlObj.pathname || urlObj.href
      };
      if (urlObj.hostname === location.hostname) {
        if (!internalSet.has(urlObj.href)) {
          internalSet.add(urlObj.href);
          internal.push(entry);
        }
      } else if (!externalSet.has(urlObj.href)) {
        externalSet.add(urlObj.href);
        external.push(entry);
      }
      if (internal.length >= 100 && external.length >= 100) {
        break;
      }
    }

    return { internal, external };
  }

  async function gatherHostingInfo() {
    const hostname = location.hostname;
    if (!hostname) {
      return null;
    }

    const records = [];
    const ipSet = new Set();
    const txtRecords = [];
    let cname = '';

    async function resolve(type) {
      try {
        const response = await fetch(`https://dns.google/resolve?name=${hostname}&type=${type}`, { credentials: 'omit' });
        if (!response.ok) {
          return [];
        }
        const data = await response.json();
        return Array.isArray(data.Answer) ? data.Answer : [];
      } catch (_) {
        return [];
      }
    }

    const aRecords = await resolve(1);
    for (const answer of aRecords) {
      if (answer.type === 1 && answer.data) {
        ipSet.add(answer.data);
        records.push({ type: 'A', value: answer.data });
      }
    }

    const cnameRecords = await resolve(5);
    for (const answer of cnameRecords) {
      if (answer.type === 5 && answer.data) {
        const value = answer.data.endsWith('.') ? answer.data.slice(0, -1) : answer.data;
        if (!cname) {
          cname = value;
        }
        records.push({ type: 'CNAME', value });
      }
    }

    const txtAnswers = await resolve(16);
    for (const answer of txtAnswers) {
      if (answer.type === 16 && answer.data) {
        txtRecords.push(answer.data);
        records.push({ type: 'TXT', value: answer.data });
      }
    }

    const ipAddresses = Array.from(ipSet);
    if (!ipAddresses.length && !cname && !txtRecords.length) {
      return null;
    }

    const provider = inferHostingProvider({ cname, ipAddresses, txtRecords });

    return {
      hostname,
      ipAddresses,
      cname,
      provider,
      records
    };
  }

  function inferHostingProvider({ cname, ipAddresses, txtRecords }) {
    const lowerCname = (cname || '').toLowerCase();
    const cnameHints = [
      { match: 'cloudfront.net', provider: 'AWS CloudFront' },
      { match: 'amazonaws.com', provider: 'Amazon Web Services' },
      { match: 'netlify.app', provider: 'Netlify' },
      { match: 'vercel-dns.com', provider: 'Vercel' },
      { match: 'vercel.app', provider: 'Vercel' },
      { match: 'github.io', provider: 'GitHub Pages' },
      { match: 'fastly.net', provider: 'Fastly' },
      { match: 'edgekey.net', provider: 'Akamai' },
      { match: 'edgesuite.net', provider: 'Akamai' },
      { match: 'azureedge.net', provider: 'Azure Front Door' },
      { match: 'trafficmanager.net', provider: 'Azure Traffic Manager' },
      { match: 'azurewebsites.net', provider: 'Azure App Service' },
      { match: 'pages.dev', provider: 'Cloudflare Pages' },
      { match: 'cloudflare.net', provider: 'Cloudflare' },
      { match: 'herokudns.com', provider: 'Heroku' },
      { match: 'siteground', provider: 'SiteGround' },
      { match: 'cdn.shopify.com', provider: 'Shopify CDN' }
    ];

    const cnameHint = cnameHints.find((hint) => lowerCname.includes(hint.match));
    if (cnameHint) {
      return cnameHint.provider;
    }

    const ipHints = [
      { prefix: '23.227.', provider: 'Shopify' },
      { prefix: '76.223.', provider: 'Amazon Web Services' },
      { prefix: '13.', provider: 'Amazon Web Services' },
      { prefix: '18.', provider: 'Amazon Web Services' },
      { prefix: '77.104.', provider: 'SiteGround' },
      { prefix: '35.214.', provider: 'SiteGround' },
      { prefix: '35.215.', provider: 'SiteGround' },
      { prefix: '34.', provider: 'Google Cloud Platform' },
      { prefix: '35.', provider: 'Google Cloud Platform' },
      { prefix: '104.21.', provider: 'Cloudflare' },
      { prefix: '104.16.', provider: 'Cloudflare' }
    ];

    for (const ip of ipAddresses || []) {
      for (const hint of ipHints) {
        if (ip.startsWith(hint.prefix)) {
          return hint.provider;
        }
      }
    }

    if (Array.isArray(txtRecords)) {
      if (txtRecords.some((txt) => /cloudflare/i.test(txt))) {
        return 'Cloudflare';
      }
      if (txtRecords.some((txt) => /siteground/i.test(txt))) {
        return 'SiteGround';
      }
      if (txtRecords.some((txt) => /shopify/i.test(txt))) {
        return 'Shopify';
      }
    }

    return '';
  }
}
