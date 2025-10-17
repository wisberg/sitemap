const FALLBACK_ICON = 'assets/default.png';
const DEFAULT_FAVICON = 'assets/icon128.png';
const COOKIE_ICON = 'assets/cookie.svg';
const SCRIPT_ICON = 'assets/server.svg';
const SOCIAL_ICON_DATA = {
  twitter: { slug: 'twitter', color: '1DA1F2' },
  x: { slug: 'x', color: '000000' },
  facebook: { slug: 'facebook', color: '1877F2' },
  instagram: { slug: 'instagram', color: 'E4405F' },
  linkedin: { slug: 'linkedin', color: '0A66C2' },
  youtube: { slug: 'youtube', color: 'FF0000' },
  tiktok: { slug: 'tiktok', color: '000000' },
  pinterest: { slug: 'pinterest', color: 'E60023' },
  snapchat: { slug: 'snapchat', color: 'FFFC00' },
  threads: { slug: 'threads', color: '000000' },
  mastodon: { slug: 'mastodon', color: '3088D4' },
  github: { slug: 'github', color: '181717' },
  dribbble: { slug: 'dribbble', color: 'EA4C89' },
  behance: { slug: 'behance', color: '1769FF' }
};

const COOKIE_DESCRIPTIONS = [
  { pattern: /^_ga/, description: 'Google Analytics visitor identifier' },
  { pattern: /^_ga_/, description: 'Google Analytics property-specific identifier' },
  { pattern: /^_gid/, description: 'Google Analytics session identifier' },
  { pattern: /^_gat/, description: 'Google Analytics request throttle' },
  { pattern: /^_gcl_/, description: 'Google Ads conversion linker' },
  { pattern: /^_uetsid/, description: 'Microsoft Advertising (Bing) session identifier' },
  { pattern: /^_uetvid/, description: 'Microsoft Advertising (Bing) visitor identifier' },
  { pattern: /^_fbp/, description: 'Meta Pixel advertising identifier' },
  { pattern: /^_fbc/, description: 'Meta Pixel conversion identifier' },
  { pattern: /^_hjSessionUser/, description: 'Hotjar persistent user identifier' },
  { pattern: /^_hj/, description: 'Hotjar session analytics' },
  { pattern: /^amplitude_/, description: 'Amplitude analytics session' },
  { pattern: /^ajs_/, description: 'Segment analytics identifier' },
  { pattern: /^_mkto_trk/, description: 'Marketo tracking cookie' },
  { pattern: /^__hstc/, description: 'HubSpot visitor tracking ID' },
  { pattern: /^hubspotutk/, description: 'HubSpot user token' },
  { pattern: /^_clck/, description: 'Microsoft Clarity visitor identifier' },
  { pattern: /^_clsk/, description: 'Microsoft Clarity session identifier' },
  { pattern: /^_scid/, description: 'Snapchat Pixel visitor identifier' },
  { pattern: /^_schn/, description: 'Snapchat Pixel hashed user identifier' },
  { pattern: /^_pin_/, description: 'Pinterest conversion tracking' },
  { pattern: /^_rdt_/, description: 'Reddit Ads tracking identifier' },
  { pattern: /^optanon/i, description: 'OneTrust consent preference' },
  { pattern: /^cookieyes/i, description: 'CookieYes consent preference' },
  { pattern: /^phpsessid/i, description: 'PHP session identifier' },
  { pattern: /^sessionid/i, description: 'Generic application session identifier' },
  { pattern: /^csrftoken/i, description: 'Cross-site request forgery protection token' },
  { pattern: /^xsrf/i, description: 'Cross-site request forgery protection token' },
  { pattern: /^__secure-/i, description: 'Secure cookie scoped to HTTPS connections' },
  { pattern: /^__host-/i, description: 'Secure host-prefixed cookie scoped to this domain' },
  { pattern: /^cfduid/i, description: 'Cloudflare visitor identifier for security' },
  { pattern: /^wfvt_/i, description: 'Wordfence security tracking token' },
  { pattern: /^wordpress_/i, description: 'WordPress authentication or settings cookie' },
  { pattern: /^wp-settings/i, description: 'WordPress user preference cookie' },
  { pattern: /^shopify/i, description: 'Shopify storefront analytics or cart cookie' },
  { pattern: /^_s$/, description: 'Shopify session identifier' },
  { pattern: /^_y$/, description: 'Shopify visitor tracking identifier' },
  { pattern: /^cs_/, description: 'Crazy Egg heatmap tracking' },
  { pattern: /^lo_/, description: 'Lucky Orange session tracking' },
  { pattern: /^mp_/, description: 'Mixpanel tracking identifier' }
];


const loadingOverlay = document.getElementById('loading-overlay');
const faviconEl = document.getElementById('site-favicon');
const hostEl = document.getElementById('site-host');
const titleEl = document.getElementById('site-title');
const overviewView = document.getElementById('overview-view');
const detailView = document.getElementById('detail-view');
const backButton = document.getElementById('back-button');
const detailIconEl = document.getElementById('detail-icon');
const detailTitleEl = document.getElementById('detail-title');
const detailCategoryEl = document.getElementById('detail-category');
const detailBodyEl = document.getElementById('detail-body');
const faviconStripEl = document.getElementById('favicon-strip');
const siteLogoSection = document.getElementById('site-logo-section');
const siteLogoLink = document.getElementById('site-logo-link');
const siteLogoImg = document.getElementById('site-logo-image');
const siteLogoPlaceholder = document.getElementById('site-logo-placeholder');
const techSectionsEl = document.getElementById('tech-sections');
const analyticsListEl = document.getElementById('analytics-list');
const marketingListEl = document.getElementById('marketing-list');
const socialButton = document.getElementById('social-preview-button');
const socialMetaEl = document.getElementById('social-preview-meta');
const sitemapButton = document.getElementById('sitemap-button');
const sitemapMetaEl = document.getElementById('sitemap-summary-meta');
const socialProfilesEl = document.getElementById('social-profiles');
const scriptSummaryEl = document.getElementById('script-summary');
const cookieSummaryEl = document.getElementById('cookie-summary');
const statusEl = document.getElementById('status');
const socialView = document.getElementById('social-view');
const socialBackButton = document.getElementById('social-back-button');
const socialImageEl = document.getElementById('social-image');
const socialImageFallbackEl = document.getElementById('social-image-fallback');
const socialSiteEl = document.getElementById('social-site-name');
const socialTitleEl = document.getElementById('social-title');
const socialDescriptionEl = document.getElementById('social-description');
const sitemapView = document.getElementById('sitemap-view');
const sitemapBackButton = document.getElementById('sitemap-back-button');
const sitemapOverviewEl = document.getElementById('sitemap-overview');
const sitemapTreeEl = document.getElementById('sitemap-tree');
const linksButton = document.getElementById('links-button');
const linksMetaEl = document.getElementById('links-summary-meta');
const hostingButton = document.getElementById('hosting-button');
const hostingMetaEl = document.getElementById('hosting-summary-meta');
const linksView = document.getElementById('links-view');
const linksBackButton = document.getElementById('links-back-button');
const hostingView = document.getElementById('hosting-view');
const hostingBackButton = document.getElementById('hosting-back-button');
const hostingOverviewEl = document.getElementById('hosting-overview');
const hostingCnameEl = document.getElementById('hosting-cname');
const hostingIpListEl = document.getElementById('hosting-ip-list');
const hostingRawListEl = document.getElementById('hosting-raw-list');
const internalLinksListEl = document.getElementById('internal-links-list');
const externalLinksListEl = document.getElementById('external-links-list');

const DEFAULT_SOCIAL_ICON_COLOR = '2D3748';

function buildSocialIconUrl(id) {
  const entry = SOCIAL_ICON_DATA[id];
  if (!entry?.slug) {
    return '';
  }
  const color = entry.color ? entry.color.replace(/^#/, '') : DEFAULT_SOCIAL_ICON_COLOR;
  return `https://cdn.simpleicons.org/${entry.slug}/${color}`;
}

function hostFaviconUrl(host) {
  if (!host) {
    return '';
  }
  return `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(host)}`;
}

let lastScanResult = null;
let lastInteractiveItem = null;
let lastSocialPreview = null;
let lastSitemap = null;
let lastLinks = null;
let lastHosting = null;
let lastTabUrl = '';
const MAX_SITEMAP_NODES = 20;

document.addEventListener('DOMContentLoaded', () => {
  if (backButton) {
    backButton.addEventListener('click', () => {
      showOverview();
      const focusTarget =
        (lastInteractiveItem && lastInteractiveItem.isConnected && lastInteractiveItem) ||
        techSectionsEl.querySelector('.item--clickable');
      if (focusTarget) {
        focusTarget.focus();
      }
    });
  }
  if (socialBackButton) {
    socialBackButton.addEventListener('click', () => {
      showOverview();
      const focusTarget =
        (lastInteractiveItem && lastInteractiveItem.isConnected && lastInteractiveItem) ||
        socialButton ||
        techSectionsEl.querySelector('.item--clickable');
      if (focusTarget) {
        focusTarget.focus();
      }
    });
  }
  if (socialButton) {
    socialButton.addEventListener('click', () => {
      if (socialButton.disabled) {
        return;
      }
      lastInteractiveItem = socialButton;
      openSocialPreview();
    });
  }
  if (sitemapBackButton) {
    sitemapBackButton.addEventListener('click', () => {
      showOverview();
      const focusTarget =
        (lastInteractiveItem && lastInteractiveItem.isConnected && lastInteractiveItem) ||
        sitemapButton ||
        techSectionsEl.querySelector('.item--clickable');
      if (focusTarget) {
        focusTarget.focus();
      }
    });
  }
  if (sitemapButton) {
    sitemapButton.addEventListener('click', () => {
      if (sitemapButton.disabled) {
        return;
      }
      lastInteractiveItem = sitemapButton;
      openSitemapView();
    });
  }
  if (linksBackButton) {
    linksBackButton.addEventListener('click', () => {
      showOverview();
      const focusTarget =
        (lastInteractiveItem && lastInteractiveItem.isConnected && lastInteractiveItem) ||
        linksButton ||
        techSectionsEl.querySelector('.item--clickable');
      if (focusTarget) {
        focusTarget.focus();
      }
    });
  }
  if (linksButton) {
    linksButton.addEventListener('click', () => {
      if (linksButton.disabled) {
        return;
      }
      lastInteractiveItem = linksButton;
      openLinksView();
    });
  }
  if (hostingBackButton) {
    hostingBackButton.addEventListener('click', () => {
      showOverview();
      const focusTarget =
        (lastInteractiveItem && lastInteractiveItem.isConnected && lastInteractiveItem) ||
        hostingButton ||
        techSectionsEl.querySelector('.item--clickable');
      if (focusTarget) {
        focusTarget.focus();
      }
    });
  }
  if (hostingButton) {
    hostingButton.addEventListener('click', () => {
      if (hostingButton.disabled) {
        return;
      }
      lastInteractiveItem = hostingButton;
      openHostingView();
    });
  }
  scanActiveTab();
});

function openExternalUrl(url) {
  if (!url) {
    return;
  }
  try {
    chrome.tabs.create({ url });
  } catch (error) {
    console.warn('Unable to open external link', error);
  }
}

async function scanActiveTab() {
  setLoadingState();

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) {
      throw new Error('No active tab detected.');
    }
    lastTabUrl = tab.url || '';

    const [{ result } = {}] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: detectTechnologies
    });

    renderScanResult(result || {});

    if (tab.url) {
      try {
        const url = new URL(tab.url);
        statusEl.textContent = `Scanned ${url.hostname} at ${new Date().toLocaleTimeString()}`;
      } catch (_) {
        statusEl.textContent = '';
      }
    }
  } catch (error) {
    renderError(`Unable to scan this tab. ${error.message || error}`);
  }
}

function setLoadingState() {
  showOverview();
  if (loadingOverlay) {
    loadingOverlay.classList.remove('loading-overlay--hidden');
  }
  lastTabUrl = '';
  lastInteractiveItem = null;
  lastSocialPreview = null;
  lastSitemap = null;
  lastLinks = null;
  hostEl.textContent = 'Scanning current tab…';
  titleEl.textContent = '';
  faviconEl.src = DEFAULT_FAVICON;
  faviconStripEl.innerHTML = '';
  resetSiteLogo();
  techSectionsEl.innerHTML = '';
  analyticsListEl.innerHTML = '';
  marketingListEl.innerHTML = '';
  scriptSummaryEl.innerHTML = '';
  cookieSummaryEl.innerHTML = '';
  statusEl.textContent = '';
  if (socialProfilesEl) {
    socialProfilesEl.innerHTML = '';
    const placeholder = document.createElement('p');
    placeholder.className = 'detail-placeholder';
    placeholder.textContent = 'Scanning for social profiles…';
    socialProfilesEl.appendChild(placeholder);
  }
  if (socialButton) {
    socialButton.disabled = true;
    socialButton.classList.add('summary-card--disabled');
    socialButton.setAttribute('aria-disabled', 'true');
    if (socialMetaEl) {
      socialMetaEl.textContent = 'Gathering meta tags…';
    }
  }
  if (sitemapButton) {
    sitemapButton.disabled = true;
    sitemapButton.classList.add('summary-card--disabled');
    sitemapButton.setAttribute('aria-disabled', 'true');
    if (sitemapMetaEl) {
      sitemapMetaEl.textContent = 'Scanning sitemap…';
    }
  }
  if (sitemapOverviewEl) {
    sitemapOverviewEl.textContent = 'Gathering sitemap data…';
  }
  if (sitemapTreeEl) {
    sitemapTreeEl.innerHTML = '';
  }
  if (linksButton) {
    linksButton.disabled = true;
    linksButton.classList.add('summary-card--disabled');
    linksButton.setAttribute('aria-disabled', 'true');
  }
  if (linksMetaEl) {
    linksMetaEl.textContent = 'Gathering links…';
  }
  if (internalLinksListEl) {
    internalLinksListEl.innerHTML = '';
  }
  if (externalLinksListEl) {
    externalLinksListEl.innerHTML = '';
  }
  if (hostingButton) {
    hostingButton.disabled = true;
    hostingButton.classList.add('summary-card--disabled');
    hostingButton.setAttribute('aria-disabled', 'true');
  }
  if (hostingMetaEl) {
    hostingMetaEl.textContent = 'Gathering records…';
  }
  if (hostingOverviewEl) {
    hostingOverviewEl.textContent = 'Gathering hosting data…';
  }
  if (hostingCnameEl) {
    hostingCnameEl.textContent = 'Checking CNAME records…';
  }
  if (hostingIpListEl) {
    hostingIpListEl.innerHTML = '';
  }
  if (hostingRawListEl) {
    hostingRawListEl.innerHTML = '';
  }
}

function renderError(message) {
  showOverview();
  if (loadingOverlay) {
    loadingOverlay.classList.add('loading-overlay--hidden');
  }
  hostEl.textContent = 'Scan unavailable';
  titleEl.textContent = '';
  faviconEl.src = DEFAULT_FAVICON;
  faviconStripEl.innerHTML = '';
  techSectionsEl.replaceChildren(createEmptyState(message));
  analyticsListEl.replaceChildren();
  marketingListEl.replaceChildren();
  scriptSummaryEl.replaceChildren();
  cookieSummaryEl.replaceChildren();
  statusEl.textContent = message;
  lastSocialPreview = null;
  lastSitemap = null;
  lastLinks = null;
  lastHosting = null;
  if (socialProfilesEl) {
    socialProfilesEl.innerHTML = '';
    const msg = document.createElement('p');
    msg.className = 'detail-placeholder';
    msg.textContent = 'No social profiles detected.';
    socialProfilesEl.appendChild(msg);
  }
  if (socialButton) {
    socialButton.disabled = true;
    socialButton.classList.add('summary-card--disabled');
    socialButton.setAttribute('aria-disabled', 'true');
    if (socialMetaEl) {
      socialMetaEl.textContent = 'No metadata available.';
    }
  }
  if (sitemapButton) {
    sitemapButton.disabled = true;
    sitemapButton.classList.add('summary-card--disabled');
    sitemapButton.setAttribute('aria-disabled', 'true');
    if (sitemapMetaEl) {
      sitemapMetaEl.textContent = 'No sitemap detected.';
    }
  }
  if (sitemapOverviewEl) {
    sitemapOverviewEl.textContent = 'No sitemap data available.';
  }
  if (sitemapTreeEl) {
    sitemapTreeEl.innerHTML = '';
  }
  if (hostingButton) {
    hostingButton.disabled = true;
    hostingButton.classList.add('summary-card--disabled');
    hostingButton.setAttribute('aria-disabled', 'true');
  }
  if (hostingMetaEl) {
    hostingMetaEl.textContent = 'No hosting info available.';
  }
  if (hostingOverviewEl) {
    hostingOverviewEl.textContent = 'We could not gather DNS records for this site.';
  }
  if (hostingCnameEl) {
    hostingCnameEl.textContent = 'No canonical name record detected.';
  }
  if (hostingIpListEl) {
    hostingIpListEl.innerHTML = '';
  }
  if (hostingRawListEl) {
    hostingRawListEl.innerHTML = '';
  }
  if (linksButton) {
    linksButton.disabled = true;
    linksButton.classList.add('summary-card--disabled');
    linksButton.setAttribute('aria-disabled', 'true');
    if (linksMetaEl) {
      linksMetaEl.textContent = 'No links detected.';
    }
  }
  if (internalLinksListEl) {
    internalLinksListEl.innerHTML = '';
  }
  if (externalLinksListEl) {
    externalLinksListEl.innerHTML = '';
  }
}

function renderScanResult(result) {
  lastScanResult = result;
  showOverview();
  if (loadingOverlay) {
    loadingOverlay.classList.add('loading-overlay--hidden');
  }

  const {
    host = '',
    title = '',
    favicons = [],
    techSections = [],
    analytics = [],
    marketing = [],
    scripts = [],
    cookies = [],
    socialPreview = null,
    sitemap = null,
    hosting = null,
    socialProfiles = [],
    links = { internal: [], external: [] }
  } = result;

  hostEl.textContent = host || 'Unknown host';
  titleEl.textContent = title;

  const primaryFavicon = favicons[0] || (host ? `https://${host}/favicon.ico` : '') || DEFAULT_FAVICON;
  faviconEl.src = primaryFavicon;

  renderSiteLogo(host, favicons);
  renderFavicons(favicons);
  renderTechSections(techSections);
  renderSocialProfiles(socialProfiles);
  renderList(analyticsListEl, analytics, 'No analytics or tracking snippets found.', {
    clickable: true,
    onItemClick: (entry) => openDetail(entry, { groupLabel: 'Analytics & Tracking' })
  });
  renderList(marketingListEl, marketing, 'No marketing widgets spotted.', {
    clickable: true,
    onItemClick: (entry) => openDetail(entry, { groupLabel: 'Marketing & Personalization' })
  });
  renderScriptsSummary(scripts);
  renderCookiesSummary(cookies);
  renderSocialPreview(host, socialPreview);
  renderSitemapSummary(host, sitemap);
  renderHostingSummary(hosting);
  renderLinksSummary(links);
}

function resetSiteLogo() {
  if (!siteLogoSection) {
    return;
  }
  siteLogoSection.classList.remove('is-hidden');
  if (siteLogoLink) {
    siteLogoLink.classList.add('is-hidden');
    siteLogoLink.href = '#';
    siteLogoLink.removeAttribute('aria-label');
  }
  if (siteLogoImg) {
    siteLogoImg.src = DEFAULT_FAVICON;
    siteLogoImg.alt = 'Site logo';
  }
  if (siteLogoPlaceholder) {
    siteLogoPlaceholder.textContent = 'Scanning for logo…';
    siteLogoPlaceholder.classList.remove('is-hidden');
  }
}

function pickSiteLogoSource(host, favicons) {
  const candidates = Array.isArray(favicons) ? favicons.filter(Boolean) : [];
  const prioritizedPatterns = [
    /apple-touch-icon/i,
    /android-chrome/i,
    /-512x512/i,
    /-384x384/i,
    /-256x256/i,
    /-192x192/i,
    /logo/i
  ];

  for (const pattern of prioritizedPatterns) {
    const match = candidates.find((icon) => pattern.test(icon));
    if (match) {
      return match;
    }
  }

  if (candidates.length) {
    return candidates[0];
  }

  if (host) {
    try {
      return new URL('/apple-touch-icon.png', `https://${host}`).href;
    } catch (_) {
      // ignore
    }
    try {
      return new URL('/favicon.ico', `https://${host}`).href;
    } catch (_) {
      // ignore
    }
  }

  return '';
}

function determineLogoLink(host, logoUrl) {
  if (lastTabUrl) {
    return lastTabUrl;
  }
  if (logoUrl) {
    try {
      const origin = new URL(logoUrl).origin;
      if (origin) {
        return origin;
      }
    } catch (_) {
      // ignore invalid logo url
    }
  }
  if (host) {
    return `https://${host}`;
  }
  return '';
}

function renderSiteLogo(host, favicons) {
  if (!siteLogoSection || !siteLogoLink || !siteLogoImg || !siteLogoPlaceholder) {
    return;
  }

  const logoUrl = pickSiteLogoSource(host, favicons);

  if (logoUrl) {
    siteLogoImg.src = logoUrl;
    siteLogoImg.alt = host ? `${host} logo` : 'Site logo';
    const linkTarget = determineLogoLink(host, logoUrl) || logoUrl;
    siteLogoLink.href = linkTarget;
    if (host) {
      siteLogoLink.setAttribute('aria-label', `Visit ${host}`);
    } else {
      siteLogoLink.removeAttribute('aria-label');
    }
    siteLogoLink.classList.remove('is-hidden');
    siteLogoPlaceholder.classList.add('is-hidden');
  } else {
    siteLogoLink.classList.add('is-hidden');
    siteLogoLink.removeAttribute('aria-label');
    siteLogoPlaceholder.textContent = 'No logo detected.';
    siteLogoPlaceholder.classList.remove('is-hidden');
  }
}

function renderFavicons(favicons) {
  faviconStripEl.innerHTML = '';
  const uniqueFavicons = Array.from(new Set(favicons || [])).slice(0, 8);

  if (!uniqueFavicons.length) {
    return;
  }

  for (const icon of uniqueFavicons) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'favicon-button';
    button.title = icon;
    try {
      const iconUrl = new URL(icon);
      button.setAttribute('aria-label', `Open icon ${iconUrl.pathname.split('/').pop() || iconUrl.hostname}`);
    } catch (_) {
      button.setAttribute('aria-label', `Open icon ${icon}`);
    }
    button.addEventListener('click', () => openExternalUrl(icon));

    const img = document.createElement('img');
    img.src = icon;
    img.alt = 'Site icon';
    button.appendChild(img);

    faviconStripEl.appendChild(button);
  }
}

function renderTechSections(sections) {
  techSectionsEl.innerHTML = '';

  if (!Array.isArray(sections) || sections.length === 0) {
    techSectionsEl.appendChild(createEmptyState('No core site technologies detected.'));
    return;
  }

  for (const section of sections) {
    const wrapper = document.createElement('div');
    wrapper.className = 'tech-section';

    const heading = document.createElement('h3');
    heading.className = 'tech-section__title';
    heading.textContent = section.name;
    wrapper.appendChild(heading);

    const list = document.createElement('ul');
    list.className = 'item-list';

    for (const item of section.items) {
      const entry = {
        ...item,
        category: item.category || section.name
      };

      list.appendChild(
        createListItem(entry, {
          clickable: true,
          onClick: () => openDetail(entry, { groupLabel: section.name })
        })
      );
    }

    wrapper.appendChild(list);
    techSectionsEl.appendChild(wrapper);
  }
}

function renderSocialProfiles(profiles) {
  if (!socialProfilesEl) {
    return;
  }

  socialProfilesEl.innerHTML = '';

  if (!Array.isArray(profiles) || profiles.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'detail-placeholder';
    empty.textContent = 'No social profiles detected on this page.';
    socialProfilesEl.appendChild(empty);
    return;
  }

  for (const profile of profiles) {
    const item = document.createElement('a');
    item.className = 'social-profile';
    item.href = profile.url;
    item.target = '_blank';
    item.rel = 'noreferrer noopener';
    item.title = profile.url;
    item.setAttribute('aria-label', `${profile.name} profile (${profile.url})`);

    const appendFallback = () => {
      const fallback = document.createElement('span');
      fallback.className = 'social-profile__fallback';
      fallback.textContent = (profile.name?.charAt(0) || '•').toUpperCase();
      item.appendChild(fallback);
    };

    const iconUrl = buildSocialIconUrl(profile.id);
    if (iconUrl) {
      const img = document.createElement('img');
      img.className = 'social-profile__img';
      img.src = iconUrl;
      img.alt = `${profile.name} icon`;
      img.referrerPolicy = 'no-referrer';
      img.loading = 'lazy';
       img.onerror = () => {
         img.onerror = null;
         img.remove();
         appendFallback();
       };
      item.appendChild(img);
    } else {
      appendFallback();
    }

    socialProfilesEl.appendChild(item);
  }
}

function renderList(container, items, emptyMessage, options = {}) {
  const { clickable = false, onItemClick } = options;
  container.innerHTML = '';

  if (!Array.isArray(items) || items.length === 0) {
    container.appendChild(createEmptyState(emptyMessage));
    return;
  }

  for (const item of items) {
    const entry = { ...item };
    container.appendChild(
      createListItem(entry, {
        clickable,
        onClick: typeof onItemClick === 'function' ? () => onItemClick(entry) : undefined
      })
    );
  }
}

function renderScriptsSummary(scripts) {
  scriptSummaryEl.innerHTML = '';

  if (!Array.isArray(scripts) || scripts.length === 0) {
    scriptSummaryEl.appendChild(createEmptyState('No external script hosts discovered.'));
    return;
  }

  const badge = createSummaryBadge({
    label: 'Script Hosts',
    meta: scripts.length === 1 ? '1 host' : `${scripts.length} hosts`,
    tone: 'accent',
    icon: '🧩',
    onClick: () =>
      openDetail(
        {
          id: 'external-scripts',
          name: 'External Scripts',
          category: 'Resources',
          icon: SCRIPT_ICON
        },
        {
          groupLabel: 'External Scripts',
          summary:
            scripts.length === 1
              ? 'Captured 1 external script host on this page.'
              : `Captured ${scripts.length} external script hosts on this page.`,
          listItems: scripts,
          mapItem: (entry) => ({
            id: entry.host,
            name: entry.host,
            displayName: entry.host,
            meta: entry.count > 1 ? `${entry.count} scripts` : '1 script',
            tooltip: entry.host,
            iconUrl: hostFaviconUrl(entry.host) || SCRIPT_ICON
          }),
          emptyMessage: 'No external script hosts discovered.'
        }
      )
  });

  scriptSummaryEl.appendChild(badge);
}

function describeCookie(name) {
  if (!name) {
    return '';
  }
  const match = COOKIE_DESCRIPTIONS.find((entry) => entry.pattern.test(name));
  return match ? match.description : '';
}

function renderCookiesSummary(cookies) {
  cookieSummaryEl.innerHTML = '';

  if (!Array.isArray(cookies) || cookies.length === 0) {
    cookieSummaryEl.appendChild(createEmptyState('No readable cookies from this context.'));
    return;
  }

  const badge = createSummaryBadge({
    label: 'Cookies',
    meta: cookies.length === 1 ? '1 cookie' : `${cookies.length} cookies`,
    tone: 'warm',
    icon: '🍪',
    onClick: () =>
      openDetail(
        {
          id: 'cookies',
          name: 'Cookies',
          category: 'Storage',
          icon: COOKIE_ICON
        },
        {
          groupLabel: 'Cookies',
          summary:
            cookies.length === 1
              ? 'Found 1 accessible cookie on this page.'
              : `Found ${cookies.length} accessible cookies on this page.`,
          listItems: cookies,
          mapItem: (entry, index) => {
            const description = describeCookie(entry.name);
            const label = entry.name || `Cookie ${index + 1}`;
            return {
              id: entry.name || `cookie-${index}`,
              name: label,
              displayName: label,
              tooltip: description ? `${label} – ${description}` : label,
              description: description || 'No quick description available.',
              actionLabel: 'Copy Cookie ID',
              copyValue: entry.name || label,
              iconUrl: COOKIE_ICON,
              layout: 'stacked'
            };
          },
          emptyMessage: 'No readable cookies from this context.'
        }
      )
  });

  cookieSummaryEl.appendChild(badge);
}

function createSummaryBadge({ label, meta, tone = 'neutral', icon, onClick }) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `summary-badge summary-badge--${tone}`;
  button.setAttribute('aria-label', `${label}${meta ? ` – ${meta}` : ''}`);

  if (icon) {
    const iconSpan = document.createElement('span');
    iconSpan.className = 'summary-badge__icon';
    iconSpan.textContent = icon;
    button.appendChild(iconSpan);
  }

  const labelSpan = document.createElement('span');
  labelSpan.textContent = label;
  button.appendChild(labelSpan);

  if (meta) {
    const metaSpan = document.createElement('span');
    metaSpan.className = 'summary-badge__meta';
    metaSpan.textContent = meta;
    button.appendChild(metaSpan);
  }

  if (typeof onClick === 'function') {
    button.addEventListener('click', () => {
      lastInteractiveItem = button;
      onClick();
    });
  }

  return button;
}

const VIEW_MAP = {
  overview: overviewView,
  detail: detailView,
  social: socialView,
  sitemap: sitemapView,
  links: linksView,
  hosting: hostingView
};

function setView(view) {
  Object.entries(VIEW_MAP).forEach(([key, element]) => {
    if (!element) {
      return;
    }
    if (key === view) {
      element.classList.add('view--active');
    } else {
      element.classList.remove('view--active');
    }
  });
}

function showOverview() {
  setView('overview');
}

function openDetail(entry, context = {}) {
  if (!entry) {
    return;
  }

  if (detailTitleEl) {
    detailTitleEl.textContent = entry.name;
  }

  const displayCategory = entry.category || context.groupLabel || '';
  const hasCategory = !!displayCategory;
  if (detailCategoryEl) {
    detailCategoryEl.textContent = hasCategory ? displayCategory : '';
    detailCategoryEl.style.display = hasCategory ? '' : 'none';
  }
  if (detailIconEl) {
    detailIconEl.onerror = () => {
      detailIconEl.onerror = null;
      detailIconEl.src = FALLBACK_ICON;
    };
    detailIconEl.src = entry.icon || FALLBACK_ICON;
    detailIconEl.alt = `${entry.name} logo`;
  }

  if (detailBodyEl) {
    detailBodyEl.innerHTML = '';

    const hostText = lastScanResult?.host ? `Detected on ${lastScanResult.host}` : 'Detected on this site';
    const contextLabel = context.groupLabel && context.groupLabel !== entry.category ? context.groupLabel : '';
    const detectionSummary = contextLabel ? `${hostText} (${contextLabel}).` : `${hostText}.`;
    const summary = document.createElement('p');
    summary.className = 'detail-placeholder';
    summary.textContent = detectionSummary;
    detailBodyEl.appendChild(summary);

    if (context.summary) {
      const contextNote = document.createElement('p');
      contextNote.className = 'detail-placeholder';
      contextNote.textContent = context.summary;
      detailBodyEl.appendChild(contextNote);
    }

    if (entry.description) {
      const description = document.createElement('p');
      description.className = 'detail-description';
      description.textContent = entry.description;
      detailBodyEl.appendChild(description);
    }

    if (entry.homepage) {
      const link = document.createElement('a');
      link.className = 'detail-link';
      link.href = entry.homepage;
      link.target = '_blank';
      link.rel = 'noreferrer noopener';
      link.textContent = `Visit ${entry.name}`;
      detailBodyEl.appendChild(link);
    }

    const listItems = Array.isArray(context.listItems) ? context.listItems : null;
    if (listItems && listItems.length) {
      const mapItem = typeof context.mapItem === 'function' ? context.mapItem : (item) => item;
      const detailList = document.createElement('ul');
      detailList.className = 'detail-list';

      listItems.forEach((item, index) => {
        const mapped = mapItem(item, index) || {};
        const normalized =
          typeof mapped === 'string'
            ? { id: `${entry.id || 'item'}-${index}`, name: mapped }
            : { id: `${entry.id || 'item'}-${index}`, name: mapped.name || mapped.id || 'Item', ...mapped };
        const li = createListItem(normalized);
        detailList.appendChild(li);
      });

      detailBodyEl.appendChild(detailList);
    } else if (context.emptyMessage) {
      const empty = document.createElement('p');
      empty.className = 'detail-placeholder';
      empty.textContent = context.emptyMessage;
      detailBodyEl.appendChild(empty);
    }
  }

  setView('detail');

  if (backButton) {
    backButton.focus();
  }
}

function renderSocialPreview(host, preview) {
  const siteHost = host || lastScanResult?.host || '';
  const hasPreview =
    preview &&
    (Boolean(preview.image) || Boolean(preview.title) || Boolean(preview.description) || Boolean(preview.siteName));

  lastSocialPreview = hasPreview ? preview : null;
  if (!socialButton) {
    return;
  }

  socialButton.disabled = !hasPreview;
  socialButton.classList.toggle('summary-card--disabled', !hasPreview);
  socialButton.setAttribute('aria-disabled', socialButton.disabled ? 'true' : 'false');

  if (socialMetaEl) {
    if (hasPreview) {
      const title = preview.title || siteHost || 'this page';
      socialMetaEl.textContent = `Tap to view ${title.length > 42 ? `${title.slice(0, 39)}…` : title}`;
    } else {
      socialMetaEl.textContent = 'No social preview metadata detected.';
    }
  }

  if (socialSiteEl) {
    if (preview?.siteName) {
      socialSiteEl.textContent = preview.siteName;
    } else {
      socialSiteEl.textContent = siteHost ? siteHost.replace(/^www\./, '') : '';
    }
  }
}

function openSocialPreview() {
  const data = lastSocialPreview || {};

  if (socialTitleEl) {
    socialTitleEl.textContent = data.title || 'No title detected';
  }
  if (socialDescriptionEl) {
    socialDescriptionEl.textContent = data.description || 'No description tags found for this page.';
  }
  if (socialSiteEl) {
    if (data.siteName) {
      socialSiteEl.textContent = data.siteName;
    } else if (lastScanResult?.host) {
      socialSiteEl.textContent = lastScanResult.host.replace(/^www\./, '');
    }
  }

  if (socialImageEl && socialImageFallbackEl) {
    if (data.image) {
      socialImageEl.src = data.image;
      socialImageEl.onerror = () => {
        socialImageEl.onerror = null;
        socialImageEl.src = '';
        socialImageEl.style.display = 'none';
        socialImageFallbackEl.style.display = 'flex';
      };
      socialImageEl.style.display = 'block';
      socialImageFallbackEl.style.display = 'none';
    } else {
      socialImageEl.src = '';
      socialImageEl.style.display = 'none';
      socialImageFallbackEl.style.display = 'flex';
    }
  }

  setView('social');

  if (socialBackButton) {
    socialBackButton.focus();
  }
}

function renderSitemapSummary(host, sitemap) {
  const siteHost = host || lastScanResult?.host || '';
  const hasTree = sitemap && sitemap.tree && Array.isArray(sitemap.tree.children) && sitemap.tree.children.length > 0;
  lastSitemap = hasTree ? sitemap : null;

  if (sitemapButton) {
    sitemapButton.disabled = !hasTree;
    sitemapButton.classList.toggle('summary-card--disabled', !hasTree);
    sitemapButton.setAttribute('aria-disabled', sitemapButton.disabled ? 'true' : 'false');
  }

  if (sitemapMetaEl) {
    if (hasTree) {
      const count = sitemap.totalUrls || sitemap.tree.count || 0;
      sitemapMetaEl.textContent = count === 1 ? '1 indexed URL' : `${count} indexed URLs`;
    } else {
      sitemapMetaEl.textContent = 'No sitemap detected.';
    }
  }

  if (sitemapOverviewEl) {
    if (hasTree) {
      const count = sitemap.totalUrls || sitemap.tree.count || 0;
      const domain = siteHost ? siteHost.replace(/^www\./, '') : 'this site';
      sitemapOverviewEl.textContent = `Exploring ${count} URLs from ${domain}. Expand folders to drill into deeper paths.`;
    } else {
      sitemapOverviewEl.textContent = 'We couldn’t spot a sitemap for this site.';
    }
  }

  if (!hasTree && sitemapTreeEl) {
    sitemapTreeEl.innerHTML = '';
  }
}

function openSitemapView() {
  if (lastSitemap?.tree) {
    renderSitemapTree(lastSitemap.tree);
  } else if (sitemapTreeEl) {
    sitemapTreeEl.innerHTML = '';
    const empty = document.createElement('p');
    empty.className = 'detail-placeholder';
    empty.textContent = 'No sitemap entries available for this site.';
    sitemapTreeEl.appendChild(empty);
  }

  setView('sitemap');

  if (sitemapBackButton) {
    sitemapBackButton.focus();
  }
}

function renderLinksSummary(links) {
  if (!linksButton || !linksMetaEl) {
    return;
  }

  const internalTotal = Array.isArray(links?.internal) ? links.internal.length : 0;
  const externalTotal = Array.isArray(links?.external) ? links.external.length : 0;
  const internal = Array.isArray(links?.internal) ? links.internal.slice(0, 100) : [];
  const external = Array.isArray(links?.external) ? links.external.slice(0, 100) : [];
  const hasLinks = internalTotal + externalTotal > 0;

  lastLinks = hasLinks
    ? { internal, external, internalTotal, externalTotal }
    : null;

  linksButton.disabled = !hasLinks;
  linksButton.classList.toggle('summary-card--disabled', !hasLinks);
  linksButton.setAttribute('aria-disabled', linksButton.disabled ? 'true' : 'false');

  if (linksMetaEl) {
    if (hasLinks) {
      linksMetaEl.textContent = `${internalTotal} internal • ${externalTotal} external`;
    } else {
      linksMetaEl.textContent = 'No links detected.';
    }
  }

  if (linksView?.classList.contains('view--active')) {
    populateLinksLists();
  }
}

function openLinksView() {
  populateLinksLists();
  setView('links');
  if (linksBackButton) {
    linksBackButton.focus();
  }
}

function populateLinksLists() {
  if (!internalLinksListEl || !externalLinksListEl) {
    return;
  }

  internalLinksListEl.innerHTML = '';
  externalLinksListEl.innerHTML = '';

  const internal = lastLinks?.internal || [];
  const external = lastLinks?.external || [];
  const internalTotal = lastLinks?.internalTotal ?? internal.length;
  const externalTotal = lastLinks?.externalTotal ?? external.length;

  if (internal.length === 0) {
    appendLinksEmpty(internalLinksListEl, 'No internal links detected.');
  } else {
    populateLinksList(internalLinksListEl, internal);
    if (internalTotal > internal.length) {
      appendLinksEmpty(
        internalLinksListEl,
        `+ ${internalTotal - internal.length} more links hidden for brevity`
      );
    }
  }

  if (external.length === 0) {
    appendLinksEmpty(externalLinksListEl, 'No external links detected.');
  } else {
    populateLinksList(externalLinksListEl, external);
    if (externalTotal > external.length) {
      appendLinksEmpty(
        externalLinksListEl,
        `+ ${externalTotal - external.length} more links hidden for brevity`
      );
    }
  }
}

function populateLinksList(container, items) {
  for (const item of items) {
    const li = document.createElement('li');
    li.className = 'links-item';

    const label = document.createElement('span');
    label.className = 'links-item__label';
    label.textContent = item.text || item.url;

    const anchor = document.createElement('a');
    anchor.className = 'links-item__url';
    anchor.href = item.url;
    anchor.target = '_blank';
    anchor.rel = 'noreferrer noopener';
    anchor.textContent = formatLinkDisplay(item.url);

    li.appendChild(label);
    li.appendChild(anchor);

    container.appendChild(li);
  }
}

function appendLinksEmpty(container, message) {
  const li = document.createElement('li');
  li.className = 'links-item';
  const span = document.createElement('span');
  span.className = 'detail-placeholder';
  span.textContent = message;
  li.appendChild(span);
  container.appendChild(li);
}

function formatLinkDisplay(url) {
  try {
    const { hostname, pathname } = new URL(url);
    return `${hostname.replace(/^www\\./, '')}${pathname === '/' ? '' : pathname}`;
  } catch (_) {
    return url;
  }
}

function renderHostingSummary(hosting) {
  if (!hostingButton || !hostingMetaEl) {
    return;
  }

  const hasData = !!(hosting && ((hosting.ipAddresses && hosting.ipAddresses.length) || hosting.cname || hosting.provider));
  lastHosting = hasData ? hosting : null;

  hostingButton.disabled = !hasData;
  hostingButton.classList.toggle('summary-card--disabled', !hasData);
  hostingButton.setAttribute('aria-disabled', hostingButton.disabled ? 'true' : 'false');

  if (!hasData) {
    hostingMetaEl.textContent = 'No hosting info available.';
    updateHostingPanel(null);
    return;
  }

  const ipCount = hosting.ipAddresses?.length ?? 0;
  hostingMetaEl.textContent = hosting.provider
    ? hosting.provider
    : ipCount > 0
      ? `${ipCount} IP${ipCount === 1 ? '' : 's'} detected`
      : 'DNS records detected';

  updateHostingPanel(hosting);
}

function openHostingView() {
  updateHostingPanel(lastHosting);
  setView('hosting');
  if (hostingBackButton) {
    hostingBackButton.focus();
  }
}

function updateHostingPanel(hosting) {
  if (hostingOverviewEl) {
    if (hosting?.provider) {
      hostingOverviewEl.textContent = `${hosting.provider} appears to be serving ${hosting.hostname}.`;
    } else if (hosting?.hostname) {
      const count = hosting.ipAddresses?.length ?? 0;
      hostingOverviewEl.textContent =
        count > 0
          ? `Detected ${count} DNS address record${count === 1 ? '' : 's'} for ${hosting.hostname}.`
          : `We captured DNS records for ${hosting.hostname}.`;
    } else {
      hostingOverviewEl.textContent = 'We could not gather DNS records for this site.';
    }
  }

  if (hostingCnameEl) {
    hostingCnameEl.textContent = hosting?.cname || 'No canonical name record detected.';
  }

  if (hostingIpListEl) {
    hostingIpListEl.innerHTML = '';
    if (hosting?.ipAddresses?.length) {
      hosting.ipAddresses.forEach((ip) => {
        const li = document.createElement('li');
        li.className = 'links-item';
        const label = document.createElement('span');
        label.className = 'links-item__label';
        label.textContent = ip;
        li.appendChild(label);
        hostingIpListEl.appendChild(li);
      });
    } else {
      appendLinksEmpty(hostingIpListEl, 'No IP address records found.');
    }
  }

  if (hostingRawListEl) {
    hostingRawListEl.innerHTML = '';
    if (hosting?.records?.length) {
      hosting.records.slice(0, 20).forEach((record) => {
        const li = document.createElement('li');
        li.className = 'links-item';
        const label = document.createElement('span');
        label.className = 'links-item__label';
        label.textContent = `${record.type} • ${record.value}`;
        li.appendChild(label);
        hostingRawListEl.appendChild(li);
      });
      if (hosting.records.length > 20) {
        appendLinksEmpty(
          hostingRawListEl,
          `+ ${hosting.records.length - 20} more records hidden for brevity`
        );
      }
    } else {
      appendLinksEmpty(hostingRawListEl, 'No additional DNS records available.');
    }
  }
}

function renderSitemapTree(tree) {
  if (!sitemapTreeEl) {
    return;
  }

  sitemapTreeEl.innerHTML = '';

  if (!tree?.children?.length) {
    const empty = document.createElement('p');
    empty.className = 'detail-placeholder';
    empty.textContent = 'No sitemap entries available for this site.';
    sitemapTreeEl.appendChild(empty);
    return;
  }

  const list = createSitemapList(tree.children, 0);
  sitemapTreeEl.appendChild(list);
}

function createSitemapList(nodes, depth) {
  const ul = document.createElement('ul');
  ul.className = 'sitemap-list';

  const visible = nodes.slice(0, MAX_SITEMAP_NODES);
  for (const node of visible) {
    ul.appendChild(createSitemapNode(node, depth));
  }

  if (nodes.length > visible.length) {
    const li = document.createElement('li');
    const more = document.createElement('div');
    more.className = 'detail-placeholder';
    more.textContent = `+ ${nodes.length - visible.length} more paths hidden`;
    li.appendChild(more);
    ul.appendChild(li);
  }

  return ul;
}

function createSitemapNode(node, depth) {
  const li = document.createElement('li');
  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  const button = document.createElement('button');
  button.className = 'sitemap-node';
  button.style.paddingLeft = `${16 + depth * 12}px`;

  if (hasChildren) {
    button.setAttribute('aria-expanded', 'false');
  } else {
    button.setAttribute('aria-expanded', 'true');
    button.classList.add('sitemap-node--leaf');
  }

  const labelWrapper = document.createElement('span');
  labelWrapper.className = 'sitemap-node__label';

  const nameSpan = document.createElement('span');
  nameSpan.className = 'sitemap-node__name';
  nameSpan.textContent = node.name || '/';
  labelWrapper.appendChild(nameSpan);

  button.appendChild(labelWrapper);

  const badge = document.createElement('span');
  badge.className = 'sitemap-node__badge';
  badge.textContent = hasChildren
    ? `${node.count} path${node.count === 1 ? '' : 's'}`
    : 'Open page';
  button.appendChild(badge);

  if (hasChildren) {
    const chevron = document.createElement('span');
    chevron.className = 'sitemap-node__chevron';
    chevron.textContent = '›';
    button.appendChild(chevron);
  }

  let childrenContainer = null;
  if (hasChildren) {
    childrenContainer = document.createElement('div');
    childrenContainer.className = 'sitemap-children';
    const childList = createSitemapList(node.children, depth + 1);
    childrenContainer.appendChild(childList);
  }

  button.addEventListener('click', (event) => {
    event.preventDefault();
    if (hasChildren && childrenContainer) {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      childrenContainer.classList.toggle('is-expanded', !expanded);
    } else if (node.url) {
      openExternalUrl(node.url);
    }
  });

  li.appendChild(button);
  if (childrenContainer) {
    li.appendChild(childrenContainer);
  }

  return li;
}

function createListItem(entry, options = {}) {
  const { clickable = false, onClick } = options;
  const li = document.createElement('li');
  li.className = 'item';

  if (clickable) {
    li.classList.add('item--clickable');
    li.tabIndex = 0;
    li.setAttribute('role', 'button');
    if (typeof onClick === 'function') {
      li.addEventListener('click', (event) => {
        event.preventDefault();
        lastInteractiveItem = li;
        onClick();
      });
      li.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          lastInteractiveItem = li;
          onClick();
        }
      });
    }
  }

  const iconWrapper = document.createElement('span');
  iconWrapper.className = 'item__icon';
  const iconUrl = entry.iconUrl || entry.icon;

  const displayName = entry.displayName || entry.name || entry.id || 'Item';

  if (iconUrl) {
    const img = document.createElement('img');
    img.src = iconUrl;
    img.alt = `${displayName} logo`;
    img.referrerPolicy = 'no-referrer';
    img.loading = 'lazy';
    iconWrapper.appendChild(img);
  } else if (entry.iconEmoji) {
    const emoji = document.createElement('span');
    emoji.className = 'item__icon-emoji';
    emoji.textContent = entry.iconEmoji;
    iconWrapper.appendChild(emoji);
  } else {
    const marker = document.createElement('span');
    marker.className = 'item__marker';
    marker.textContent = '•';
    iconWrapper.appendChild(marker);
  }

  li.appendChild(iconWrapper);

  const content = document.createElement('div');
  content.className = 'item__content';
  if (entry.layout === 'stacked') {
    li.classList.add('item--stacked');
    content.classList.add('item__content--stacked');
  }
  li.appendChild(content);

  const label = document.createElement('span');
  label.className = 'item__label';
  label.textContent = displayName;
  if (entry.tooltip) {
    label.title = entry.tooltip;
  }
  content.appendChild(label);

  if (entry.layout === 'stacked') {
    const descriptionText = entry.description || entry.meta || '';
    if (descriptionText) {
      const description = document.createElement('span');
      description.className = 'item__description';
      description.textContent = descriptionText;
      content.appendChild(description);
    }
  } else if (entry.meta) {
    const meta = document.createElement('span');
    meta.className = 'item__meta';
    meta.textContent = entry.meta;
    content.appendChild(meta);
  }

  if (entry.copyValue) {
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'item__action';
    action.textContent = entry.actionLabel || 'Copy';
    if (entry.tooltip) {
      action.title = entry.tooltip;
    } else if (entry.copyValue) {
      action.title = entry.copyValue;
    } else {
      action.title = displayName;
    }
    action.addEventListener('click', async (event) => {
      event.stopPropagation();
      try {
        await navigator.clipboard.writeText(entry.copyValue);
        const original = action.textContent;
        action.textContent = 'Copied!';
        setTimeout(() => {
          action.textContent = original;
        }, 1200);
      } catch (_) {
        action.textContent = 'Failed';
        setTimeout(() => {
          action.textContent = entry.actionLabel || 'Copy';
        }, 1200);
      }
    });
    if (entry.layout === 'stacked') {
      action.classList.add('item__action--stacked');
    }
    content.appendChild(action);
  }

  return li;
}

function createEmptyState(message) {
  const div = document.createElement('div');
  div.className = 'empty-state';
  div.textContent = message;
  return div;
}

function truncate(text, maxLength) {
  if (!text || text.length <= maxLength) {
    return text || '';
  }
  return `${text.substring(0, maxLength)}…`;
}
