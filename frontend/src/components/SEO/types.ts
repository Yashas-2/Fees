// Global SEO Type Definitions
// Created: 2025-12-07
// Purpose: TypeScript interfaces for SEO meta tags, Open Graph, Twitter Cards, and Structured Data
// Domain: https://www.eduexpertai.com

// ===== META TAGS =====
export interface MetaData {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  robots?: string;
  author?: string;
  viewport?: string;
  language?: string;
  revisitAfter?: string;
  googleSiteVerification?: string;
}

// ===== OPEN GRAPH =====
export interface OpenGraphData {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  url: string;
  type?: 'website' | 'article' | 'profile';
  siteName?: string;
  locale?: string;
  imageWidth?: string;
  imageHeight?: string;
  imageType?: string;
  imageSecureUrl?: string;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
}

// ===== TWITTER CARDS =====
export interface TwitterCardData {
  card: 'summary' | 'summary_large_image' | 'app' | 'player';
  site?: string;
  creator?: string;
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

// ===== STRUCTURED DATA (JSON-LD) =====
export interface StructuredDataBase {
  '@context': 'https://schema.org';
  '@type': string;
  [key: string]: any;
}

export interface WebsiteStructuredData extends StructuredDataBase {
  '@type': 'WebSite';
  name: string;
  url: string;
  description?: string;
  potentialAction?: {
    '@type': 'SearchAction';
    target: string;
    'query-input': string;
  };
  publisher?: {
    '@type': 'Organization';
    name: string;
    logo: string;
  };
}

export interface OrganizationStructuredData extends StructuredDataBase {
  '@type': 'Organization';
  name: string;
  url: string;
  logo: string | { '@type': 'ImageObject'; url: string; width?: string; height?: string };
  description?: string;
  contactPoint?: {
    '@type': 'ContactPoint';
    telephone?: string;
    contactType: string;
    email?: string;
    availableLanguage?: string[];
  };
  sameAs?: string[];
  foundingDate?: string;
  address?: {
    '@type': 'PostalAddress';
    addressCountry: string;
    addressRegion?: string;
    addressLocality?: string;
  };
}

export interface BreadcrumbStructuredData extends StructuredDataBase {
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

export interface NewsArticleStructuredData extends StructuredDataBase {
  '@type': 'NewsArticle';
  headline: string;
  description: string;
  image: string | string[];
  datePublished: string;
  dateModified?: string;
  author: {
    '@type': 'Organization' | 'Person';
    name: string;
    url?: string;
  };
  publisher: {
    '@type': 'Organization';
    name: string;
    logo: {
      '@type': 'ImageObject';
      url: string;
      width?: string;
      height?: string;
    };
  };
  keywords?: string;
  articleSection?: string;
  articleBody?: string;
  about?: Array<{
    '@type': 'Thing';
    name: string;
  }>;
  locationCreated?: {
    '@type': 'Place';
    name: string;
  };
  inLanguage?: string;
  isAccessibleForFree?: boolean;
}

export interface FAQStructuredData extends StructuredDataBase {
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }>;
}

// ===== MAIN SEO DATA CONTAINER =====
export interface SEOPageData {
  meta: MetaData;
  openGraph: OpenGraphData;
  twitter: TwitterCardData;
  structuredData?: StructuredDataBase[];
}

// ===== HELPER TYPES =====
export interface SEOConfig {
  defaultTitle: string;
  titleTemplate: string; // e.g., "%s | EducExpertAI"
  defaultDescription: string;
  defaultImage: string;
  defaultKeywords: string[];
  siteName: string;
  siteUrl: string;
  twitterHandle?: string;
  facebookAppId?: string;
  organizationName: string;
  organizationLogo: string;
}
