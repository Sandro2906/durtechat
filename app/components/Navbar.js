"use client";

import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Početna", href: "/" },
    { name: "O nama", href: "/about" },
    { name: "Internet trgovina", href: "https://sanitarije.hr" },
    { name: "Kupaonice", href: "/kupaonice" },
    { name: "Usluge", href: "/usluge" },
    { name: "Galerija", href: "/galerija" },
    { name: "Reference", href: "/reference" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  return (
    <nav className="bg-white shadow-md px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* LOGO */}
        <Link href="/">
          <Image
            src="/image/logo.png"
            alt="Durtech Logo"
            width={200}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex items-center gap-2 text-black">
          {links.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                className="px-5 py-3 rounded-xl transition-all duration-300 hover:bg-cyan-400 hover:text-white block"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* MOBILE BUTTON */}
        <button
          className="lg:hidden text-3xl text-black"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <ul className="lg:hidden mt-4 flex flex-col gap-2 bg-white rounded-2xl p-3 shadow-xl">
          {links.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="w-full block px-4 py-3 rounded-xl text-black transition-all duration-300 hover:bg-cyan-400 hover:text-white"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};