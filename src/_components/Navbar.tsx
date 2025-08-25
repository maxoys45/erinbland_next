"use client";

import { useContext, useEffect, useRef } from "react";
import clsx from "clsx";
import slugify from "slugify";
import { NavItems } from "@/@types/sanity";

import { useUIStore } from "@/store/uiStore";

import NavLink from "./NavLink";

// import AppContext from "../context/appContext";
// import type { AppContextType } from "../context/types";

// import pages from "../content/pages.json";

// import Close from "/cross.svg?react";
// import LinkedIn from "/linkedin.svg?react";

export default async function Navbar({ nav }: { nav: NavItems }) {
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const { isMenuOpen, toggleMenu } = useUIStore();

  if (!nav) return null;

  // useEffect(() => {
  //   if (isMenuOpen) {
  //     document.addEventListener("mousedown", handleClickOutside);
  //   }

  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [isMenuOpen]);

  // const handleClickOutside = (event: MouseEvent) => {
  //   if (
  //     sidebarRef.current &&
  //     !sidebarRef.current.contains(event.target as Node)
  //   ) {
  //     toggleMenu(true);
  //   }
  // };

  return (
    <nav
      className={clsx(
        "max-md:fixed max-md:top-0 max-md:right-0 max-md:bottom-0 max-md:left-0 max-md:flex max-md:w-full max-md:justify-end max-md:bg-black/20 max-md:transition-opacity",
        isMenuOpen
          ? "max-md:pointer-events-auto max-md:opacity-100"
          : "max-md:pointer-events-none max-md:opacity-0"
      )}
    >
      <div
        className={clsx(
          "flex flex-col max-md:w-80 max-md:bg-white max-md:px-6 max-md:py-6 max-md:shadow-sm max-md:transition-transform max-md:delay-75",
          isMenuOpen ? "max-md:translate-x-0" : "max-md:translate-x-100"
        )}
        ref={sidebarRef}
      >
        <ul className="mt-8 mb-auto flex flex-col gap-2 md:mt-0">
          {nav &&
            nav.map((item) => {
              const url = slugify(item, { lower: true });

              return (
                <li key={url}>
                  <NavLink url={url}>{item}</NavLink>
                </li>
              );
            })}
        </ul>

        {/* <button
          className="absolute top-0 right-0 mt-4 mr-4 h-[30px] w-[30px] cursor-pointer p-[2px] md:hidden"
          onClick={() => toggleMenu(isMenuOpen)}
        >
          <Close fill="#666" />
        </button> */}

        {/* <div className="mt-8 flex items-center gap-2">
          <a
            className="block"
            href="https://www.linkedin.com/in/erin-bland"
            target="_blank"
          >
            <LinkedIn
              width="20"
              className="fill-gray-600 transition-[fill] hover:fill-black"
            />
          </a>
        </div> */}
      </div>
    </nav>
  );
}
