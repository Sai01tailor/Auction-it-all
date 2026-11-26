import { useEffect } from 'react';

const SITE_URL = 'https://bidkar.in';
const DEFAULT_IMAGE = `${SITE_URL}/hero/gavel.jpg`;

/**
 * SEO Component — Dynamically updates <title>, canonical link, meta tags,
 * OpenGraph, Twitter cards, and optional JSON-LD structured data per route.
 */
export default function SEO({
  title,
  description,
  keywords,
  ogImage,
  ogUrl,
  canonicalPath,
  noindex = false,
  ogType = 'website',
  structuredData = null,
}) {
  useEffect(() => {
    // 1. Dynamic Page Title
    const baseTitle = 'BidKar.in | Online Auction Site in India & Live Bidding Platform';
    const finalTitle = title
      ? (/bidkar/i.test(title) ? title : `${title} | BidKar.in`)
      : baseTitle;
    document.title = finalTitle;

    // Helper to create or update head meta tags
    const setMetaTag = (name, content, isProperty = false) => {
      if (!content) return;
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (isProperty) {
          element.setAttribute('property', name);
        } else {
          element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to create or update <link> tags
    const setLinkTag = (rel, href) => {
      if (!href) return;
      let link = document.querySelector(`link[rel="${rel}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    const resolvedPath = canonicalPath ?? window.location.pathname;
    const canonicalUrl = `${SITE_URL}${resolvedPath === '/' ? '/' : resolvedPath}`;
    const resolvedImage = ogImage || DEFAULT_IMAGE;
    const defaultDesc =
      'BidKar.in is a trusted online auction site in India for live bidding on verified electronics, watches, cars, art & real estate with 10% escrow security.';
    const finalDesc = description || defaultDesc;

    // 2. Canonical & Robots
    setLinkTag('canonical', canonicalUrl);
    setMetaTag(
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    // 3. Standard Meta Description & Keywords
    setMetaTag('description', finalDesc);
    if (keywords) {
      setMetaTag('keywords', keywords);
    }

    // 4. OpenGraph Meta Tags (Facebook / WhatsApp / LinkedIn previews)
    setMetaTag('og:title', finalTitle, true);
    setMetaTag('og:description', finalDesc, true);
    setMetaTag('og:image', resolvedImage, true);
    setMetaTag('og:url', ogUrl || canonicalUrl, true);
    setMetaTag('og:type', ogType, true);
    setMetaTag('og:site_name', 'BidKar.in', true);
    setMetaTag('og:locale', 'en_IN', true);

    // 5. Twitter Card Meta Tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', finalTitle);
    setMetaTag('twitter:description', finalDesc);
    setMetaTag('twitter:image', resolvedImage);
    setMetaTag('twitter:url', ogUrl || canonicalUrl);

    // 6. Route-level JSON-LD Structured Data (if provided)
    const existingRouteLd = document.querySelector('script[data-seo-route-ld="true"]');
    if (existingRouteLd) existingRouteLd.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-route-ld', 'true');
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const ld = document.querySelector('script[data-seo-route-ld="true"]');
      if (ld) ld.remove();
    };
  }, [title, description, keywords, ogImage, ogUrl, canonicalPath, noindex, ogType, structuredData]);

  return null;
}
