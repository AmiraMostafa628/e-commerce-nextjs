"use client";
import React from "react";
import NavBarBtn from "./NavBarBtn";
import { Allura } from "next/font/google";
import { useSession, signIn, signOut } from "next-auth/react";

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
});

const navBarItems = [
  {
    page: "Products",
    href: "/products",
  },
  {
    page: "Category",
    href: "/category",
  },
  {
    page: "Cart",
    href: "/cart",
  },
];
export default function NavBar() {
  const { data: session, status } = useSession();
  console.log("Session:", session);

  return (
    <nav className="px-5 py-2 bg-[#E75552] flex m-0 items-center">
      <div className="w-10 h-10 rounded-full overflow-hidden hover:cursor-pointer me-3">
        <img
          src="/logo.jpg"
          alt="Logo"
          className="w-full h-full object-cover"
        />
      </div>

      <p className={`${allura.className} text-white text-xl`}>Cartique</p>
      <ul className="flex gap-4 list-none ms-auto me-10">
        {navBarItems.map(({ page, href }) => (
          <NavBarBtn key={page} name={page} href={href} />
        ))}
      </ul>
      {status === "authenticated" && session?.user?.image ? (
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img src={session.user.image} alt="User Avatar" />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-40"
          >
            <li>
              <button onClick={() => signOut()} className="text-[#E75552]">
                Sign Out
              </button>
            </li>
          </ul>
        </div>
      ) : (
        <button
          onClick={() => signIn(undefined, { callbackUrl: "/" })}
          className="bg-white text-[#E75552] px-3 py-1 rounded text-sm font-medium"
        >
          Login
        </button>
      )}
    </nav>
  );
}
