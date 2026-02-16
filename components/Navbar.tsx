"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from 'next/image';

import {
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Categories", href: "#" },
  { label: "Deals", href: "#" },
  { label: "About", href: "#" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Main navbar */}
      <motion.nav
        className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-xl z-50 border-b border-gray-100"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container mx-auto px-5 py-3">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <motion.div
              className="text-2xl font-bold cursor-pointer select-none"
              whileHover={{ scale: 1.05 }}
            >
                <Link href="/">
              <span className="text-red-600">Kashmir</span>
              <span className="text-gray-900">Mobile</span>
                </Link>
            </motion.div>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-red-600 hover:text-red-600 font-bold "
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">

          <a href={`https://wa.me/+923154104696?text=Hi%20I%27m%20interested%20in%20your%20product`} className="hidden md:block">
          <Button className="mt-4 w-full p-6 rounded-lg bg-red-600 text-white font-bold hover:bg-red-500 transition">
                  <Image alt="Kashmir-mobiles-whatsapp-phone-number" width={24} height={24} src="/whatsapp.svg" className="w-6 h-6 mr-2 text-white" />
            Contact Now
          </Button>
          </a>

              {/* Mobile menu toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Slide-down panel */}
            <motion.div
              className="fixed top-[64px] left-0 right-0 bg-white z-50 border-b border-gray-100 md:hidden"
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="px-6 py-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block text-lg font-medium text-gray-800 hover:text-red-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="pt-4 border-t">
          <a href={`https://wa.me/+923154104696?text=Hi%20I%27m%20interested%20in%20your%20product`} className="">
          <Button className="mt-4 w-full py-2 rounded-lg bg-red-600 text-white font-bold hover:bg-red-500 transition">
                  <Image alt="Kashmir-mobiles-whatsapp-phone-number" width={24} src="/whatsapp.svg" className="w-6 h-6 mr-2 text-white" />
            Contact Now
          </Button>
          </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
