import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { SITE_HEADER_CONFIG } from "@/lib/site-header-config";
import { cn } from "@/lib/utils";

const HeaderTextLink = ({ href, label, external, underlined, onClick, className = "" }) => {
  const underlineClass = underlined ? "underline underline-offset-2 decoration-[1.5px]" : "";

  if (external) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`text-sm text-[#555] transition-colors hover:text-black ${underlineClass} ${className}`}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      to={href}
      onClick={onClick}
      className={`text-sm text-[#555] transition-colors hover:text-black ${underlineClass} ${className}`}
    >
      {label}
    </Link>
  );
};

const HeaderAction = ({ action, onClick }) => {
  const baseClass = "text-sm transition-colors";

  if (action.variant === "pill" || action.variant === "pill-green") {
    const pillClass =
      action.variant === "pill-green"
        ? "inline-flex h-10 items-center rounded-full bg-[#00d26a] px-8 font-semibold text-[#073b2a] hover:bg-[#00bf61]"
        : "inline-flex h-10 items-center rounded-full bg-[#222] px-10 font-medium text-white hover:bg-black";

    return (
      <a
        href={action.href}
        onClick={onClick}
        className={`${baseClass} ${pillClass}`}
      >
        {action.label}
      </a>
    );
  }

  if (action.external) {
    return (
      <a href={action.href} onClick={onClick} className={`${baseClass} text-[#555] hover:text-black`}>
        {action.label}
      </a>
    );
  }

  return (
    <Link to={action.href} onClick={onClick} className={`${baseClass} text-[#555] hover:text-black`}>
      {action.label}
    </Link>
  );
};

const SectionNavLink = ({ link, active, onClick }) => (
  <a
    href={link.href}
    onClick={onClick}
    className={cn(
      "group inline-flex items-center justify-center rounded-full px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:px-5 sm:py-2.5 sm:text-[14px]",
      active
        ? "bg-white/16 text-white shadow-[0_10px_24px_rgba(0,0,0,0.16)] backdrop-blur-xl"
        : "text-white/68 hover:bg-white/10 hover:text-white"
    )}
  >
    <span>{link.label}</span>
  </a>
);

export default function GlobalHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const {
    brand,
    navLinks,
    actions,
    topLinksLeft,
    topLinksRight,
    languageLabel,
    searchPlaceholder,
    searchResultsUrl,
    platformNavLinks,
    platformCta,
  } = SITE_HEADER_CONFIG;
  const currentQuery = useMemo(() => new URLSearchParams(location.search).get("search") ?? "", [location.search]);
  const [searchValue, setSearchValue] = useState(currentQuery);
  const hash = location.hash || "#";

  useEffect(() => {
    setSearchValue(currentQuery);
  }, [currentQuery]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const normalized = searchValue.trim();
    const query = normalized ? `?search=${encodeURIComponent(normalized)}` : "";
    window.location.href = `${searchResultsUrl}${query}`;
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8e8e8] bg-[#f5f5f5]">
      <div className="mx-auto hidden w-full max-w-[1360px] items-center justify-between px-6 py-2.5 lg:flex">
        <div className="flex items-center gap-9">
          {topLinksLeft.map((link) => (
            <HeaderTextLink key={link.label} {...link} className="text-[14px] font-medium text-[#4f4f4f]" />
          ))}
        </div>
        <div className="flex items-center gap-9">
          {topLinksRight.map((link) => (
            <HeaderTextLink key={link.label} {...link} className="text-[14px] font-medium text-[#4f4f4f]" />
          ))}
          <button type="button" className="inline-flex items-center gap-2 text-[14px] font-medium text-[#4f4f4f]">
            <span role="img" aria-label="US flag">
              🇺🇸
            </span>
            {languageLabel}
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1360px] items-center gap-4 px-4 py-3 sm:px-6 lg:px-6">
        <Link to={brand.homePath} className="flex items-center" onClick={() => setMobileOpen(false)}>
          <img src={brand.logoUrl} alt={brand.name} className="h-[42px] w-auto sm:h-[46px]" />
        </Link>

        <form
          onSubmit={handleSearchSubmit}
          className="hidden h-11 w-full max-w-[420px] items-center rounded-full border border-[#2d2d2d] bg-white px-4 lg:flex"
        >
          <Search className="h-4 w-4 text-[#777]" />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder={searchPlaceholder}
            className="h-full w-full border-none bg-transparent px-3 text-sm text-[#222] outline-none placeholder:text-[#999]"
            aria-label="Search courses"
          />
        </form>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <HeaderTextLink key={link.label} {...link} className="text-[14px] font-medium text-[#3f3f3f]" />
          ))}
          {actions.map((action) => (
            <HeaderAction key={action.label} action={action} />
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="ml-auto inline-flex items-center justify-center rounded-md p-2 text-foreground lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#e6e6e6] bg-[#f8f8f8] px-4 py-4 lg:hidden sm:px-6">
          <form onSubmit={handleSearchSubmit} className="mb-4 flex h-11 items-center rounded-full border border-[#212121] bg-white px-4">
            <Search className="h-4 w-4 text-[#777]" />
            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder={searchPlaceholder}
              className="h-full w-full border-none bg-transparent px-3 text-sm text-[#222] outline-none placeholder:text-[#999]"
              aria-label="Search courses"
            />
          </form>

          <nav className="rounded-3xl border border-[#e6e6e6] bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7a7a7a]">Quick jump</p>
                <p className="mt-1 text-sm font-semibold text-[#222]">Explore the platform</p>
              </div>
              <span className="hidden rounded-full bg-[#f3f3f3] px-3 py-1 text-[11px] font-medium text-[#666] sm:inline-flex">
                Tap to jump
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {platformNavLinks.map((link) => {
                const isActive = hash === link.href.replace("/", "");
                return (
                  <SectionNavLink
                    key={link.label}
                    link={link}
                    active={isActive}
                    onClick={() => setMobileOpen(false)}
                  />
                );
              })}
            </div>
            <div className="mt-3">
              <HeaderAction action={platformCta} onClick={() => setMobileOpen(false)} />
            </div>
          </nav>

          <nav className="mt-4 space-y-3 border-t border-[#e6e6e6] pt-4">
            {navLinks.map((link) => (
              <HeaderTextLink key={link.label} {...link} onClick={() => setMobileOpen(false)} className="block" />
            ))}
          </nav>

          <div className="mt-4 space-y-3 border-t border-[#e6e6e6] pt-4">
            {actions.map((action) => (
              <HeaderAction key={action.label} action={action} onClick={() => setMobileOpen(false)} />
            ))}
          </div>

          <div className="mt-4 space-y-2 border-t border-[#e6e6e6] pt-4">
            {[...topLinksLeft, ...topLinksRight].map((link) => (
              <HeaderTextLink key={link.label} {...link} onClick={() => setMobileOpen(false)} className="block" />
            ))}
          </div>
        </div>
      ) : null}

      <div className="fixed bottom-8 right-5 z-[70]">
        <a
          href={platformCta.href}
          className="inline-flex items-center rounded-full bg-[#00d26a] px-6 py-3 text-sm font-semibold text-[#073b2a] shadow-[0_10px_30px_rgba(0,210,106,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#00bf61] hover:shadow-[0_14px_36px_rgba(0,210,106,0.45)]"
        >
          Limited offer - {platformCta.label}
        </a>
      </div>
    </header>
  );
}
