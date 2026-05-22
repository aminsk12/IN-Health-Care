"use client";

import Link from "next/link";
import { Button } from "../ui/button";

const PublicNavebar = () => {
  const navLinks = [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "Services",
      href: "#services",
    },
    {
      name: "How it works",
      href: "#how-it-works",
    },
    {
      name: "Doctors",
      href: "#top-doctors",
    },
    {
      name: "Pricing",
      href: "#pricing",
    },
  ];
  return (
    <header className="sticky top-0 z-50 w-full  shadow-md bg-white/50 ">
      <nav className="flex items-center justify-around py-4 container mx-auto">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          IND Health Care
        </Link>

        <div className=" hidden md:block mx-auto items-center justify-between py-4">
          <ul className="flex space-x-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 `}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Button className="bg-blue-600 text-white hover:bg-blue-700">
          <Link href="/login">Login</Link>
        </Button>
      </nav>
    </header>
  );
};

export default PublicNavebar;
