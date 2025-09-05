"use client";
import Head from "next/head";
import React, { useState } from "react";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div>
      <Head>
        <title className="text-red-700">Zimbabwe Revenue Authority</title>
        <meta
          name="description"
          content="Zimbabwe Revenue Authority - Integrity, Transparency, Fairness, Commitment, Innovativeness"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <img
                src="/logo.webp"
                alt="Zimbabwe Revenue Authority"
                className="h-16 mr-4"
              />
              <div>
                <h1 className="text-xl font-bold text-green-900">
                  Zimbabwe Revenue Authority
                </h1>
                <div className="flex flex-wrap gap-2 mt-1">
                  {[
                    "integrity",
                    "transparency",
                    "fairness",
                    "commitment",
                    "innovativeness",
                  ].map((value) => (
                    <span key={value} className="text-xs text-green-700">
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="absolute right-3 top-2 text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="bg-green-900 text-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-3">
              <button
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              <div className="hidden md:flex space-x-6">
                <a href="/" className="font-medium hover:text-green-200">
                  Home
                </a>
                <a
                  href="/about-us"
                  className="font-medium hover:text-green-200"
                >
                  About Us
                </a>
                <a href="/customs" className="font-medium hover:text-green-200">
                  Customs
                </a>
                <a
                  href="/domestic-taxes"
                  className="font-medium hover:text-green-200"
                >
                  Domestic Taxes
                </a>
                <a href="/news" className="font-medium hover:text-green-200">
                  News
                </a>
                <a
                  href="/downloads"
                  className="font-medium hover:text-green-200"
                >
                  Downloads
                </a>
                <a
                  href="/contact-us"
                  className="font-medium hover:text-green-200"
                >
                  Contact Us
                </a>
              </div>

              <div className="hidden md:block">
                <a
                  href="#"
                  className="bg-green-700 hover:bg-green-600 px-4 py-2 rounded-lg font-medium"
                >
                  E-Services
                </a>
              </div>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
              <div className="md:hidden py-4">
                <a href="/" className="block py-2 px-4 hover:bg-green-800">
                  Home
                </a>
                <a
                  href="/about-us"
                  className="block py-2 px-4 hover:bg-green-800"
                >
                  About Us
                </a>
                <a
                  href="/customs"
                  className="block py-2 px-4 hover:bg-green-800"
                >
                  Customs
                </a>
                <a
                  href="/domestic-taxes"
                  className="block py-2 px-4 hover:bg-green-800"
                >
                  Domestic Taxes
                </a>
                <a href="/news" className="block py-2 px-4 hover:bg-green-800">
                  News
                </a>
                <a
                  href="/downloads"
                  className="block py-2 px-4 hover:bg-green-800"
                >
                  Downloads
                </a>
                <a
                  href="/contact-us"
                  className="block py-2 px-4 hover:bg-green-800"
                >
                  Contact Us
                </a>
                <a
                  href="#"
                  className="block py-2 px-4 bg-green-700 mt-2 rounded-lg"
                >
                  E-Services
                </a>
              </div>
            )}
          </div>
        </nav>
      </header>
    </div>
  );
}

export default Header;
