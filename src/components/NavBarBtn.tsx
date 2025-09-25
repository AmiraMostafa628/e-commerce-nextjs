"use client";
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

interface props {
  name: string;
  href: string;
}

export default function NavBarBtn({ name, href }: props) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <li>
      <Link
        href={href}
        className={`px-3 py-2 text-sm ${
          isActive ? "text-[#6B4F4F] font-bold" : "text-white"
        }`}
      >
        {name}
      </Link>
    </li>
  );
}
