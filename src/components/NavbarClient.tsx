"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import SignOut from "./SignOut";

type NavbarClientProps = {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
};

export default function NavbarClient({ user }: NavbarClientProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className="py-4 px-4 md:px-10 my-6 md:my-8 mx-4 md:mx-20 border rounded-2xl
    bg-gradient-to-r from-white/10 via-white/25 to-white/10"
    >
      <div className="flex items-center justify-between gap-4">
        <Link href={"/"} onClick={closeMenu}>
          <span className="md:hidden text-xl md:text-2xl font-semibold">
            TestimonialHub
          </span>
        </Link>
        <button
          type="button"
          onClick={toggleMenu}
          className="md:hidden inline-flex items-center justify-center rounded-lg
        p-2 text-white/80 hover:text-white focus:outline-none focus-visible:ring-2
        focus-visible:ring-white/70"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`${
          isOpen ? "mt-4 flex flex-col gap-4" : "hidden"
        } md:mt-0 md:flex md:flex-row md:items-center md:justify-between md:gap-5`}
      >
        <Link href={"/"} onClick={closeMenu}>
          <span className="hidden md:inline text-xl md:text-2xl font-semibold">
            TestimonialHub
          </span>
        </Link>

        <div className="md:flex md:flex-row md:gap-4 flex flex-col gap-2">
          {user ? (
            <>
              <Link
                className="py-2 px-4 md:px-6 rounded cursor-pointer bg-gradient-to-b 
            from-white/50 to-gray-300 text-black text-sm md:text-base"
                href={"/dashboard"}
                onClick={closeMenu}
              >
                Dashboard
              </Link>
              <SignOut />
              {user.image ? (
                <span className="flex justify-center">
                  <Image
                    src={user.image}
                    alt="Profile photo"
                    width={40}
                    height={40}
                    className="rounded-full cursor-pointer"
                  />
                </span>
              ) : null}
            </>
          ) : (
            <Link
              className="py-3 px-6 md:px-10 rounded cursor-pointer bg-gradient-to-b 
          from-white/50 to-gray-300 text-black text-sm md:text-base text-center"
              href={"/auth/register"}
              onClick={closeMenu}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
