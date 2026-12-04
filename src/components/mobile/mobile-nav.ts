export type MobileNavItem = {
  to: string;
  label: string;
  match: (pathname: string) => boolean;
};

export const mobileNavItems: MobileNavItem[] = [
  { to: "/", label: "home", match: (pathname) => pathname === "/" },
  { to: "/writeups", label: "writeups", match: (pathname) => pathname.startsWith("/writeups") },
  { to: "/about", label: "about", match: (pathname) => pathname.startsWith("/about") },
  { to: "/contact", label: "contact", match: (pathname) => pathname.startsWith("/contact") },
];
