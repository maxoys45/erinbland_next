"use client";

import { useUIStore } from "@/store/uiStore";

// import Burger from "/menu.svg?react";

const BurgerButton = () => {
  const { isMenuOpen, toggleMenu } = useUIStore();

  return (
    <button
      className="h-[30px] w-[30px] cursor-pointer p-[2px] md:hidden"
      onClick={() => toggleMenu(isMenuOpen)}
    >
      {/* <Burger fill="#666" /> */}
    </button>
  );
};

export default BurgerButton;
