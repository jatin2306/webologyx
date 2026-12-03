"use client";

import { useCallback, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import SiteContainer from "./SiteContainer";
import PortfolioWorkCard from "./PortfolioWorkCard";
import PortfolioViewFilterTabs from "./PortfolioViewFilterTabs";
import Button from "./Button";
import {
  getPortfolioPageProjects,
  portfolioFilters,
  portfolioServiceFilters,
  projectMatchesIndustryFilter,
  projectMatchesServiceFilter,
} from "@/data/portfolioProjects";
import {
  defaultPortfolioFilterState,
  parsePortfolioFiltersFromSearchParams,
  parsePortfolioPathSegments,
  portfolioPathWithFilters,
} from "@/data/portfolioFilterUrl";
import "./portfolio-page.css";

const industryFilters = portfolioFilters.filter((f) => f.id !== "all");
/** Real client work — same set the homepage treats as best projects, not sample cards. */
function isBestProject(project) {
  if (project.featuredTier === "flagship" || project.featuredTier === "spotlight") return true;
  return typeof project.imageSrc === "string" && project.imageSrc.startsWith("/images/");
}

/**
 * Rendered on the server (static export): filters come from the route segments and
 * the project list is computed synchronously, so crawlers get the full page.
 */
export default function PortfolioPageContent({ segments }) {
  const router = useRouter();
  const filters = useMemo(() => parsePortfolioPathSegments(segments), [segments]);
  const allProjects = useMemo(() => getPortfolioPageProjects(), []);

  // Legacy ?category= / ?capability= / ?view= links redirect to the path URLs.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const legacy = parsePortfolioFiltersFromSearchParams(query);
    if (legacy.viewMode === defaultPortfolioFilterState.viewMode) return;
    router.replace(portfolioPathWithFilters(legacy), { scroll: false });
  }, [router]);

  const { viewMode, industryFilter, serviceFilter } = filters;

  const pushFilters = useCallback(
    (next) => {
      router.push(portfolioPathWithFilters(next), { scroll: false });
    },
    [router]
  );

  const projects = useMemo(() => {
    let list = allProjects.filter(isBestProject);
    if (viewMode === "industries" && industryFilter !== "all") {
      list = list.filter((p) => projectMatchesIndustryFilter(p, industryFilter));
    }
    if (viewMode === "services" && serviceFilter !== "all") {
      list = list.filter((p) => projectMatchesServiceFilter(p, serviceFilter));
    }
    return list;
  }, [allProjects, viewMode, industryFilter, serviceFilter]);

  const activeIndustryLabel =
    industryFilter === "all"
      ? "All industries"
      : industryFilters.find((f) => f.id === industryFilter)?.label ?? "Industries";

  const activeCapabilityLabel =
    portfolioServiceFilters.find((f) => f.id === serviceFilter)?.label ?? "All capabilities";

  const showFilterHeading =
    ((viewMode === "industries" && industryFilter !== "all") ||
      (viewMode === "services" && serviceFilter !== "all"));

  const filterHeadingLabel =
    viewMode === "industries" ? activeIndustryLabel : activeCapabilityLabel;

  return (
    <div className="portfolio-page">
      <div className="portfolio-work-hero-band">
        <section className="portfolio-work-hero" aria-labelledby="portfolio-work-title">
          <SiteContainer className="portfolio-work-hero-inner">
            <span className="section-label-light portfolio-work-kicker">Portfolio</span>
            <h1 id="portfolio-work-title" className="portfolio-work-title">
              Our Best <span className="portfolio-work-title-accent">Projects</span>
            </h1>
            <p className="portfolio-work-lead">
              Selected client products and platforms, from healthcare and fintech to real estate and AI.
            </p>
          </SiteContainer>
        </section>

        <div className="portfolio-work-filter-dock">
          <SiteContainer>
            <div className="portfolio-work-filter-shell" role="group" aria-label="Filter projects">
              <div className="portfolio-work-filter-bar">
                <PortfolioViewFilterTabs
                  viewMode={viewMode}
                  industryFilter={industryFilter}
                  serviceFilter={serviceFilter}
                  industryOptions={industryFilters}
                  capabilityOptions={portfolioServiceFilters}
                  onAllProjects={() => pushFilters(defaultPortfolioFilterState)}
                  onSelectIndustry={(id) =>
                    pushFilters({
                      viewMode: "industries",
                      industryFilter: id,
                      serviceFilter: "all",
                    })
                  }
                  onSelectCapability={(id) =>
                    pushFilters({
                      viewMode: "services",
                      industryFilter: "all",
                      serviceFilter: id,
                    })
                  }
                />
              </div>
            </div>
          </SiteContainer>
        </div>
      </div>

      <section className="portfolio-work-grid-section" aria-label="Project gallery">
        <SiteContainer>
          {showFilterHeading ? (
            <p className="portfolio-work-filter-heading">
              Showing <strong>{filterHeadingLabel}</strong>
            </p>
          ) : null}
          {projects.length === 0 ? (
            <p className="portfolio-work-empty">
              Nothing matched that filter. Try &ldquo;All projects&rdquo; or another option.
            </p>
          ) : (
            <>
              <ul className="portfolio-work-grid portfolio-work-grid--pair">
                {projects.map((project) => (
                  <li key={project.id} className="portfolio-work-grid-cell">
                    <PortfolioWorkCard project={project} detailed />
                  </li>
                ))}
              </ul>
            </>
          )}
        </SiteContainer>
      </section>

      <section className="portfolio-work-cta-band" aria-labelledby="portfolio-cta-title">
        <SiteContainer>
          <div className="portfolio-work-cta-panel">
            <div className="portfolio-work-cta-copy">
              <h2 id="portfolio-cta-title" className="portfolio-work-cta-title">
                Planning something similar?
              </h2>
              <p className="portfolio-work-cta-desc">
                Tell us about your roadmap — we&apos;ll help you scope, estimate, and ship with a
                dedicated Webologyx Technologies squad.
              </p>
            </div>
            <div className="portfolio-work-cta-actions">
              <Button href="/book-a-call" variant="outline-light" size="md" className="rounded-full gap-2 border-white bg-white !text-[#111111] hover:bg-neutral-100">
                Book a call
                <ArrowUpRight size={16} aria-hidden />
              </Button>
              <Link href="/contact-us" className="portfolio-work-cta-link">
                Contact us
              </Link>
            </div>
          </div>
        </SiteContainer>
      </section>
    </div>
  );
}
