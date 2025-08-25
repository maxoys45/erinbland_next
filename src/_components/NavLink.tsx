"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

interface NavLinkProps {
  url: string;
  children: React.ReactNode;
}
const NavLink = ({ url, children }: NavLinkProps) => {
  const pathname = usePathname().substr(1);

  console.log("path= " + pathname);
  console.log("url= " + url);

  const isActive = pathname === url;

  return (
    <Link
      href={url === "about" ? "/" : `/${url}`}
      className={clsx(
        "navlink",
        isActive && "text-black after:opacity-100 md:after:translate-x-0"
      )}
    >
      {children}
    </Link>
  );
};

export default NavLink;
