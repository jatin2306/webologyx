/** Public site identity. */
export const siteUrl = "https://www.webologyx.com";
export const brandName = "Webologyx Technologies";
export const brandShort = "Webologyx";
export const contactEmail = "info@webologyx.com";

/**
 * Common misspellings / variants so search and schema still match the brand.
 * Visible copy should keep using brandName / brandShort.
 */
export const brandAlternateNames = [
  "WebologyX",
  "Webologix",
  "Webologics",
  "Webology",
  "Webologex",
  "Webalogyx",
  "Webiologyx",
  "Webolojix",
  "Webologixs",
  "WeboLogix",
  "Webo Logix",
  "Webologix Technologies",
  "Webologics Technologies",
  "Webology Technologies",
  "Webologex Technologies",
  "Webologyx Technology",
  "Webologix Technology",
  "Webologics Technology",
  "Webologyx Technologies India",
  "Webologix India",
  "Webologics India",
];

/** Official social profiles (Organization sameAs / SEO). No Facebook. */
export const linkedInUrl = "https://www.linkedin.com/company/webologyx";
export const instagramUrl = "https://www.instagram.com/webologyx/";
export const whatsAppUrl = "https://wa.me/919205210930";

/** Schema.org sameAs — public brand profiles only. */
export const socialLinks = [linkedInUrl, instagramUrl];

export const organizationId = `${siteUrl}/#organization`;

export const organizationLogo = {
  "@type": "ImageObject",
  url: `${siteUrl}/images/logo-wordmark.png`,
  width: 560,
  height: 96,
};

/** Compact Organization node for publishers / creators (includes sameAs). */
export function buildOrganizationSchema(extra = {}) {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: brandName,
    url: `${siteUrl}/`,
    logo: organizationLogo,
    sameAs: socialLinks,
    ...extra,
  };
}

/** Prefer referencing the root Organization graph node. */
export function organizationRef() {
  return { "@id": organizationId };
}
