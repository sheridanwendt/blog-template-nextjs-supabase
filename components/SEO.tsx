import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
}

export default function SEO({ title, description, image = '/logo.png', noindex = false }: SEOProps) {
  useEffect(() => {
    document.title = title;

    const updateMetaTag = (selector: string, attribute: string, content: string) => {
      let metaTag = document.querySelector(selector);
      if (metaTag) {
        metaTag.setAttribute(attribute, content);
      } else {
        metaTag = document.createElement('meta');
        const attrName = selector.includes('property=') ? 'property' : 'name';
        const attrValue = selector.match(/["']([^"']+)["']/)?.[1];
        if (attrValue) {
          metaTag.setAttribute(attrName, attrValue);
          metaTag.setAttribute(attribute, content);
          document.head.appendChild(metaTag);
        }
      }
    };

    updateMetaTag('meta[name="description"]', 'content', description);

    updateMetaTag('meta[property="og:title"]', 'content', title);
    updateMetaTag('meta[property="og:description"]', 'content', description);
    updateMetaTag('meta[property="og:image"]', 'content', image);

    updateMetaTag('meta[name="twitter:title"]', 'content', title);
    updateMetaTag('meta[name="twitter:description"]', 'content', description);
    updateMetaTag('meta[name="twitter:image"]', 'content', image);

    if (noindex) {
      let metaRobots = document.querySelector('meta[name="robots"]');
      if (metaRobots) {
        metaRobots.setAttribute('content', 'noindex, nofollow');
      } else {
        metaRobots = document.createElement('meta');
        metaRobots.setAttribute('name', 'robots');
        metaRobots.setAttribute('content', 'noindex, nofollow');
        document.head.appendChild(metaRobots);
      }
    } else {
      const metaRobots = document.querySelector('meta[name="robots"]');
      if (metaRobots) {
        metaRobots.remove();
      }
    }
  }, [title, description, image, noindex]);

  return null;
}
