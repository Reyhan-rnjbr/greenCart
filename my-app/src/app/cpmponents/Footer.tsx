"use client";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#e1fee2] px-6 md:px-16 lg:px-24 xl:px-32 mt-24">
      <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
        <div>
          <img src="/logo.svg" alt="" className="w-34 md:w-32" />
          <p className="max-w-[410px] mt-6">
            We deliver fresh groceries and snacks straight to your door. Trusted
            by thousands, we aim to make your shopping experience simple and
            affordable.
          </p>
        </div>
        <div className="flex flex-wrap justify-between w-3/8 space-y-5">
          <div>
            <h2 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">
              Quick Links
            </h2>
            <ul className="text-sm space-y-1">
              <li>
                <Link href="/" className="hover:underline transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Offers & Deals
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">
              Need help?
            </h2>
            <ul className="text-sm space-y-1">
              <li>
                <Link href="#" className="hover:underline transition">
                  Delivery Information
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Payment Methods
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Track your Order
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">
              Follow Us
            </h2>
            <ul className="text-sm space-y-1">
              <li>
                <Link href="#" className="hover:underline transition">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  Facebook
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline transition">
                  YouTube
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className="py-4 text-center text-sm md:text-base">Copyright 2025 © GreatStack.dev All Right Reserved.</p>
    </div>
  );
};

export default Footer;
