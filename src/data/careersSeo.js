import { careersFaqs, careersHiringEmail } from "@/data/careersPage";
import { buildFaqPageJsonLd } from "@/data/seoCatalog";
import {
  brandName,
  buildOrganizationSchema,
  organizationRef,
  siteUrl,
} from "@/data/site";
import { getJobs } from "@/lib/jobs";

export const careersIndexUrl = `${siteUrl}/careers`;

export function getJobUrl(slug) {
  return `${siteUrl}/careers/${slug}`;
}

export function getJobKeywords(job) {
  return [
    ...(job.keywords || []),
    job.title,
    `${job.title} jobs`,
    `${job.title} Noida`,
    `${brandName} careers`,
    `${brandName} jobs`,
    job.departmentLabel,
    job.team,
    "Noida",
    brandName,
  ].filter(Boolean);
}

export function buildJobPostingJsonLd(job) {
  const description = [
    job.excerpt,
    "",
    String(job.bodyMarkdown || "")
      .replace(/[#>*_`]/g, "")
      .trim(),
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 5000);

  return {
    "@type": "JobPosting",
    "@id": `${getJobUrl(job.slug)}#job`,
    title: job.title,
    description,
    datePosted: job.date,
    ...(job.validThrough ? { validThrough: job.validThrough } : {}),
    employmentType: job.employmentType,
    hiringOrganization: buildOrganizationSchema(),
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201309",
        addressCountry: "IN",
        streetAddress: "Noida One, B-8, Block B, Industrial Area, Sector 62",
      },
    },
    applicantLocationRequirements: {
      "@type": "Country",
      name: "IN",
    },
    jobLocationType: "TELECOMMUTE",
    url: getJobUrl(job.slug),
    directApply: false,
    identifier: {
      "@type": "PropertyValue",
      name: brandName,
      value: job.slug,
    },
  };
}

export function buildCareersIndexJsonLd(jobs = getJobs()) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${careersIndexUrl}#page`,
        url: careersIndexUrl,
        name: `Careers | ${brandName}`,
        description: `Open roles at ${brandName} — engineering and growth careers from Noida.`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: organizationRef(),
        mainEntity: { "@id": `${careersIndexUrl}#roles` },
      },
      {
        "@type": "ItemList",
        "@id": `${careersIndexUrl}#roles`,
        name: `Open roles at ${brandName}`,
        numberOfItems: jobs.length,
        itemListElement: jobs.map((job, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: getJobUrl(job.slug),
          name: job.title,
          item: { "@id": `${getJobUrl(job.slug)}#job` },
        })),
      },
      ...jobs.map(buildJobPostingJsonLd),
      buildFaqPageJsonLd(careersFaqs, careersIndexUrl),
    ],
  };
}

export function buildJobPageJsonLd(job, related = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildJobPostingJsonLd(job),
      {
        "@type": "BreadcrumbList",
        "@id": `${getJobUrl(job.slug)}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Careers",
            item: careersIndexUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: job.title,
            item: getJobUrl(job.slug),
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": getJobUrl(job.slug),
        url: getJobUrl(job.slug),
        name: `${job.seoTitle || job.title} | ${brandName}`,
        description: job.seoDescription || job.excerpt,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${getJobUrl(job.slug)}#job` },
      },
      ...(related.length
        ? [
            {
              "@type": "ItemList",
              name: "Related openings",
              itemListElement: related.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: getJobUrl(item.slug),
                name: item.title,
              })),
            },
          ]
        : []),
    ],
  };
}

export { careersHiringEmail };
