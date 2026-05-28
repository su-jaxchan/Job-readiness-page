export const SITE_HEADER_CONFIG = {
  brand: {
    name: "SkillUp",
    logoUrl: "https://s3-ap-southeast-1.amazonaws.com/skillup-resources/app/media/logo/logo3x.png",
    homePath: "/",
  },
  topLinksLeft: [
    { label: "For Sponsors", href: "https://skillup.global/for-sponsors", external: true },
    { label: "For Schools", href: "https://skillup.global/for-schools", external: true },
    { label: "For Companies", href: "https://skillup.global/for-companies", external: true },
    { label: "The Skillup Foundation", href: "https://skillup.global/foundation", external: true },
  ],
  topLinksRight: [
    { label: "Job Ready Bundle", href: "https://skillup.global/job-ready-bundle", external: true, underlined: true },
    { label: "FAQ", href: "https://skillup.global/faq", external: true },
    { label: "Contact Us", href: "https://skillup.global/contact-us", external: true },
  ],
  navLinks: [
    { label: "Home", href: "/", external: false },
    { label: "About", href: "https://skillup.global/about", external: true },
    { label: "Courses", href: "/#courses", external: false },
  ],
  actions: [
    { label: "Login", href: "https://skillup.global/login", external: true, variant: "link" },
    { label: "Register", href: "https://skillup.global/register", external: true, variant: "pill" },
  ],
  languageLabel: "English",
  searchPlaceholder: "Search courses",
  searchResultsUrl: "https://skillup.global/en/courses",
  platformNavLinks: [
    { label: "Courses", href: "/#courses", external: false },
    { label: "Pricing", href: "/#pricing", external: false },
    { label: "Partners", href: "/#partners", external: false },
    { label: "Success Stories", href: "/#proof", external: false },
  ],
  platformCta: { label: "Enrol Now - $59", href: "/#pricing", external: false, variant: "pill-green" },
};
