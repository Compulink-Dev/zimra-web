"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOffice, setSelectedOffice] = useState("Head Office");

  // Sample data - in a real app this would come from API/DB
  const slides = [
    {
      id: 1,
      image: "/images/slides/website_bannerCC.jpg",
      title: "VAT Registration",
      description: "Register for VAT online through our new portal",
      link: "/domestic-taxes/vat/vat-registration",
      buttonText: "Register Now",
    },
    {
      id: 2,
      image: "/images/slides/ETIP_ZIMRA_22.jpg",
      title: "Apply for TIP online",
      description:
        "Convenient and quick application for visitors coming to Zimbabwe",
      link: "https://ecustoms.zimra.co.zw/etip/",
      buttonText: "Apply Online",
    },
    {
      id: 3,
      image: "/images/slides/585_baner.jpeg",
      title: "Digital Services",
      description: "Access all our services through our digital platforms",
      link: "/",
      buttonText: "Explore Services",
    },
  ];

  const newsItems = [
    {
      id: 1,
      date: "04 September 2025",
      title: "Strategic Plan 2026–2030",
      excerpt:
        "In partnership with stakeholders, we are co-creating our 2026–2030 Strategic Plan...",
      category: "Story",
      image: "/images/compressed/stake_small.JPG",
    },
    {
      id: 2,
      date: "01 September 2025",
      title: "Digital Tools Driving Economic Future",
      excerpt: "Honourable Finance Minister was joined by...",
      category: "Story",
      image: "/images/compressed/fbbbbb_small.JPG",
    },
    {
      id: 3,
      date: "05 August 2025",
      title: "Temporary Import Permit Online",
      excerpt:
        "ZIMRA has an online ETIP platform that seeks to make it convenient...",
      category: "Taxman's Corner",
      image: "/images/compressed/ETIP__small.jpg",
    },
    {
      id: 4,
      date: "18 July 2025",
      title: "ZIMRA on Track to Meet 2025 Revenue Target",
      excerpt: "The Zimbabwe Revenue Authority remains firmly on course...",
      category: "News",
      image: "/images/compressed/cg_parly_small.jpeg",
    },
  ];

  const quickLinks = [
    {
      name: "TaRMS Self-Service Portal",
      url: "https://mytaxselfservice.zimra.co.zw/auth/login",
    },
    { name: "ASYCUDA World", url: "http://asy.zimra.co.zw/" },
    { name: "Domestic Taxes Contacts", url: "/publications-documents" },
    { name: "eTip Portal", url: "https://ecustoms.zimra.co.zw/etip/" },
    {
      name: "Exchange Rates",
      url: "/downloads/category/77-exchange-rates-2023",
    },
    { name: "Tax Tables", url: "/domestic-taxes/tax-tables" },
    {
      name: "Whistle-Blower Portal",
      url: "https://whistleblower.zimra.co.zw/",
    },
    { name: "E-Tariff", url: "https://etariff.zimra.co.zw/" },
  ];

  const offices = [
    {
      title: "Head Office",
      phones: "0242 758891-5 / 790813-4 / 08677010157",
      address: "ZB Centre Corner Kwame Nkrumah Ave/1st Street PO Box 4360",
      region: "Harare",
      contact: "Toll free 585, 086 8800 7614, Email contactcentre@zimra.co.zw",
    },
    {
      title: "Beitbridge Border Post",
      phones: "(0286) 22529, 22259",
      address: "P Bag 5746 Beitbridge",
      region: "Region 2 and Beitbridge",
      contact: "(0286) 22303",
    },
    {
      title: "Bulawayo",
      phones: "(09) 883 748",
      address: "Mhlahlandlela Building Block C Bulawayo P.O. Box 601 Bulawayo",
      region: "Region 2 and Beitbridge",
      contact: "(09) 68 854",
    },
    {
      title: "Mutare",
      phones: "(020) 64332/61912/65760/ 64629",
      address: "ZIMRE Centre 109 H. Chitepo Street P O Box 890 Mutare",
      region: "Region 3",
      contact: "(020) 64371",
    },
  ];

  const downloads = [
    { name: "2016 ZIMRA Annual Report", url: "#" },
    { name: "2017 Zimra Annual Report", url: "#" },
    { name: "FORM 121 Removal and Transit Bond", url: "#" },
    { name: "FORM 123 TEMPORARY IMPORTATION BOND", url: "#" },
    { name: "FORM 125 BOND ON A WAREHOUSE", url: "#" },
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 7000);
    return () => clearTimeout(timer);
  }, [currentSlide, slides.length]);

  const selectedOfficeData =
    offices.find((office) => office.title === selectedOffice) || offices[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      <main>
        {/* Hero Carousel with Framer Motion */}
        <section className="relative h-96 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="container mx-auto px-4 h-full flex items-center">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-white max-w-lg"
                >
                  <h2 className="text-3xl font-bold mb-2">
                    {slides[currentSlide].title}
                  </h2>
                  <p className="mb-4">{slides[currentSlide].description}</p>
                  <a
                    href={slides[currentSlide].link}
                    className="inline-block bg-green-700 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium"
                  >
                    {slides[currentSlide].buttonText}
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel controls */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full ${currentSlide === index ? "bg-white" : "bg-white bg-opacity-50"}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation arrows */}
          <button
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white bg-black bg-opacity-50 p-2 rounded-full"
            onClick={() =>
              setCurrentSlide(
                currentSlide === 0 ? slides.length - 1 : currentSlide - 1
              )
            }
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white bg-black bg-opacity-50 p-2 rounded-full"
            onClick={() =>
              setCurrentSlide(
                currentSlide === slides.length - 1 ? 0 : currentSlide + 1
              )
            }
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </section>

        {/* Quick Links */}
        <section className="bg-green-800 text-white py-6">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="text-center p-3 bg-green-700 hover:bg-green-600 rounded-lg transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Latest News */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">
                Latest News & Notices
              </h2>
              <a
                href="/news"
                className="text-green-700 hover:text-green-900 font-medium"
              >
                View All
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newsItems.map((news) => (
                <motion.div
                  key={news.id}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <div
                    className="h-40 bg-cover bg-center"
                    style={{ backgroundImage: `url(${news.image})` }}
                  ></div>
                  <div className="p-4">
                    <span className="text-sm text-green-700">{news.date}</span>
                    <h3 className="font-semibold text-lg mt-2 mb-2 hover:text-green-700">
                      <a href="#">{news.title}</a>
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{news.excerpt}</p>
                    <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      {news.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              Question Of The Day
            </h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-green-700 font-medium mb-2">Question</div>
              <h3 className="text-xl font-semibold mb-4">
                Why is it taking long to fix the eservices/ e filing system
                which is at most times inaccessible yet it was meant to ease
                taxpayer compliance cost?
              </h3>
              <div className="text-green-700 font-medium mb-2">Answer</div>
              <p className="text-gray-700">
                ZIMRA is working on improving the E services platform through
                increased bandwidth and acquisition of new servers. Once these
                are in place, there should be an improvement on the E- Services
                platform.
              </p>
            </div>
          </div>
        </section>

        {/* Contact & Downloads */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Contact Directory */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Contact Directory
                </h2>

                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Search for ZIMRA offices/border posts..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (e.target.value) {
                        const found = offices.find((office) =>
                          office.title
                            .toLowerCase()
                            .includes(e.target.value.toLowerCase())
                        );
                        if (found) setSelectedOffice(found.title);
                      }
                    }}
                  />
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-700 mb-2">
                        Office
                      </h3>
                      <p className="text-green-700 font-medium">
                        {selectedOfficeData.title}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {selectedOfficeData.region}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-700 mb-2">
                        Phone(s)
                      </h3>
                      <p>{selectedOfficeData.phones}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-700 mb-2">
                        Address
                      </h3>
                      <p className="text-sm">{selectedOfficeData.address}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-700 mb-2">
                        Contact Details
                      </h3>
                      <p className="text-sm">{selectedOfficeData.contact}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Downloads */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Latest Downloads
                </h2>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <ul className="space-y-3">
                    {downloads.map((download, index) => (
                      <li key={index}>
                        <a
                          href={download.url}
                          className="flex items-center text-green-700 hover:text-green-900"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 mr-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          {download.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/downloads"
                    className="inline-block mt-4 text-green-700 hover:text-green-900 font-medium"
                  >
                    View all downloads →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
