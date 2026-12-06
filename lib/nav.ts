export type NavItem = { href: string; label: string; children?: { href: string; label: string; note: string }[] };

/** Home first. Only real routes. */
export const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/audit", label: "Audit" },
  { href: "/solutions", label: "What we offer" },
  {
    href: "/engineering",
    label: "Engineering",
    children: [
      { href: "/engineering", label: "Engineering method", note: "Nine stages · FAT / SAT" },
      { href: "/technologies", label: "Technologies", note: "Stack, protocols & vendors" },
    ],
  },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
