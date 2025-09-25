"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { label: "Clothing", href: "/category/clothing" },
    { label: "Jewelery", href: "/category/jewelery" },
    { label: "Electronics", href: "/category/electronics" },
  ];

  return (
    <aside className="sidebar">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`block py-2 ${
            pathname === link.href ? "text-[#E75552] font-bold" : ""
          }`}
        >
          {link.label}
        </Link>
      ))}
    </aside>
  );
}
