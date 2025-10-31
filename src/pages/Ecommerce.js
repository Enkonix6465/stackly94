import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};
const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};
const cardVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  hover: {
    y: -10,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};
const fadeInUp = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const EcommercePage = () => {
  const [language, setLanguage] = useState("en");
  const navigate = useNavigate();

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "en";
    setLanguage(savedLanguage);
    const handleLanguageChange = (event) => {
      setLanguage(event.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => {
      window.removeEventListener("languageChange", handleLanguageChange);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-black">
      {/* Section 1: Hero with Background Video for E-Commerce */}
      <section className="relative w-screen h-screen m-0 p-0 overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/videos/ecommerce-hero.mp4" type="video/mp4" />
          <div className="absolute inset-0 bg-gradient-to-br from-pink-900 to-black"></div>
        </video>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-pink-900/40 to-black/80 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl z-5"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-400/10 rounded-full blur-3xl z-5"
          animate={{ scale: [1.2, 1, 1.2], x: [0, -40, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-6xl"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
            >
              <span className="w-3 h-3 bg-pink-500 rounded-full mr-3 animate-pulse"></span>
              <span className="text-white font-medium text-lg">
                E-Commerce Solutions
              </span>
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl font-extrabold text-white mb-6 leading-tight"
            >
              Sell
              <motion.span
                className="block bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0%", "100%", "0%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Online
              </motion.span>
              With Confidence
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-pink-100 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Powerful, scalable e-commerce solutions for freelancers, agencies, and
              creative businesses to grow and thrive online.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-6 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-pink-600 text-white rounded-xl hover:bg-pink-700 transition-all duration-300 font-bold text-lg shadow-2xl shadow-pink-600/30"
                onClick={() => navigate("/contact")}
              >
                Start Your Store
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border-2 border-white text-white rounded-xl hover:bg-white/10 transition-all duration-300 font-bold text-lg backdrop-blur-sm"
                onClick={() =>
                  document.getElementById("services").scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                View Solutions
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center">
            <span className="text-white text-sm mb-2">Scroll to Explore</span>
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <motion.div
                className="w-1 h-3 bg-white rounded-full mt-2"
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      </section>
      {/* Section: Image Left, Content Right for E-Commerce */}
      <section className="py-20 bg-pink-50 dark:bg-pink-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="w-full flex justify-center">
              <img
                src="/images/ecommerce-showcase.jpg"
                alt="E-Commerce Showcase"
                className="rounded-3xl shadow-2xl w-full max-w-md object-cover border-4 border-pink-100 dark:border-pink-900"
                style={{ minHeight: "320px", background: "#fce7f3" }}
              />
            </div>
            <div className="w-full">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-6">
                <span className="w-2 h-2 bg-pink-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-pink-700 dark:text-pink-300 font-medium">
                  E-Commerce Solutions
                </span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-bold text-black dark:text-white mb-6">
                Launch Your Online Store
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-xl">
                We build custom e-commerce platforms that are fast, secure, and
                designed to convert visitors into loyal customers.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                  Seamless shopping experience
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                  Secure payments & checkout
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                  Inventory & order management
                </li>
              </ul>
              <div className="flex gap-4">
                <button
                  className="px-8 py-3 bg-pink-600 text-white rounded-xl font-bold shadow-lg hover:bg-pink-700 transition-all duration-300"
                  onClick={() => navigate("/contact")}
                >
                  Get Started
                </button>
                <button
                  className="px-8 py-3 border-2 border-pink-600 text-pink-600 rounded-xl font-bold hover:bg-pink-50 transition-all duration-300"
                  onClick={() => navigate("/portfolio")}
                >
                  See Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Section 2: E-Commerce Services Showcase */}
      <section id="services" className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-6">
                <span className="w-2 h-2 bg-pink-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-pink-700 dark:text-pink-300 font-medium">
                  E-Commerce Services
                </span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Full-Spectrum{" "}
                <span className="text-pink-600 dark:text-pink-400">
                  E-Commerce Solutions
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                From product catalog to checkout, we deliver comprehensive
                e-commerce services tailored to your business
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                // E-Commerce services
                {
                  icon: "🛒",
                  title: "Storefront Design",
                  description:
                    "Beautiful, conversion-focused online stores for every brand",
                  features: [
                    "Custom Themes",
                    "Mobile Optimization",
                    "Brand Integration",
                    "A/B Testing",
                  ],
                  gradient: "from-pink-500 to-pink-600",
                },
                {
                  icon: "💳",
                  title: "Payment Integration",
                  description:
                    "Secure, seamless payment gateways for global customers",
                  features: [
                    "Stripe/PayPal",
                    "Multi-Currency",
                    "Fraud Protection",
                    "Fast Checkout",
                  ],
                  gradient: "from-pink-600 to-pink-700",
                },
                {
                  icon: "📦",
                  title: "Inventory Management",
                  description:
                    "Real-time inventory tracking and order fulfillment",
                  features: [
                    "Stock Alerts",
                    "Order Tracking",
                    "Shipping Integration",
                    "Returns",
                  ],
                  gradient: "from-pink-700 to-pink-800",
                },
                {
                  icon: "📈",
                  title: "Analytics & SEO",
                  description:
                    "Optimize your store for search engines and track performance",
                  features: [
                    "SEO Tools",
                    "Google Analytics",
                    "Conversion Tracking",
                    "Reports",
                  ],
                  gradient: "from-pink-800 to-pink-900",
                },
                {
                  icon: "🔒",
                  title: "Security & Compliance",
                  description:
                    "Protect your business and customers with robust security",
                  features: [
                    "SSL Certificates",
                    "GDPR Compliance",
                    "Data Encryption",
                    "Access Control",
                  ],
                  gradient: "from-pink-900 to-pink-950",
                },
                {
                  icon: "🛠️",
                  title: "Ongoing Support",
                  description:
                    "Continuous updates and support to keep your store running smoothly",
                  features: [
                    "Maintenance",
                    "Feature Upgrades",
                    "Performance Monitoring",
                    "Technical Support",
                  ],
                  gradient: "from-pink-950 to-black",
                },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 hover:border-pink-500 transition-all duration-500"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}
                  ></div>
                  <motion.div
                    className="w-20 h-20 bg-pink-50 dark:bg-pink-900/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {service.icon}
                  </motion.div>
                  <h3 className="text-2xl font-bold text-black dark:text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center text-gray-700 dark:text-gray-300"
                      >
                        <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.div
                    className="w-0 h-1 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full group-hover:w-full transition-all duration-500 delay-200"
                    whileHover={{ width: "100%" }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      {/* Section 3: E-Commerce Technology Stack */}
      <section className="py-20 bg-pink-50 dark:bg-pink-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-6">
                <span className="w-2 h-2 bg-pink-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-pink-700 dark:text-pink-300 font-medium">
                  Tech Stack
                </span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Built with{" "}
                <span className="text-pink-600 dark:text-pink-400">
                  E-Commerce Technology
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Leveraging the best platforms and tools to deliver secure,
                scalable, and high-converting online stores
              </p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-16">
              {[
                // E-Commerce tech stack
                { name: "Shopify", icon: "🛍️", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "WooCommerce", icon: "🛒", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "Magento", icon: "🧲", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "Stripe", icon: "💳", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "PayPal", icon: "💸", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "Firebase", icon: "🔥", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "React", icon: "⚛️", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "Next.js", icon: "▲", color: "bg-black dark:bg-white text-white dark:text-black" },
                { name: "Node.js", icon: "🟢", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "AWS", icon: "☁️", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "Figma", icon: "🎯", color: "bg-purple-100 dark:bg-purple-900/30" },
                { name: "Git", icon: "📚", color: "bg-orange-100 dark:bg-orange-900/30" }
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0], transition: { duration: 0.3 } }}
                  className={`${tech.color} rounded-2xl p-6 text-center group cursor-pointer border border-gray-200 dark:border-gray-700`}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {tech.icon}
                  </div>
                  <div className="font-semibold text-gray-800 dark:text-gray-200 text-sm">
                    {tech.name}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div
              variants={fadeInUp}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                  // E-Commerce stats
                  { number: "99.9%", label: "Uptime Guarantee", icon: "⚡" },
                  { number: "<2s", label: "Load Time", icon: "🚀" },
                  { number: "A+", label: "Conversion Grade", icon: "🏆" },
                  { number: "24/7", label: "Support", icon: "🛡️" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="group"
                  >
                    <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/20 rounded-2xl flex items-center justify-center text-2xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                      {stat.icon}
                    </div>
                    <div className="text-2xl font-bold text-pink-600 dark:text-pink-400 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-600 dark:text-gray-300 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* Section 4: E-Commerce Process & Methodology */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-6">
                <span className="w-2 h-2 bg-pink-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-pink-700 dark:text-pink-300 font-medium">
                  Our Process
                </span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                How We{" "}
                <span className="text-pink-600 dark:text-pink-400">Build Stores</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                A proven, strategic approach that ensures your e-commerce project
                succeeds from planning to launch
              </p>
            </motion.div>
            <div className="flex flex-col items-center">
              <div className="w-full max-w-3xl flex items-center mb-12">
                {[0, 1, 2, 3].map((step, idx) => (
                  <React.Fragment key={idx}>
                    <div className={`flex flex-col items-center z-10`}>
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0.5 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: idx * 0.2 }}
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg border-4 ${
                          idx === 0
                            ? "bg-pink-600 text-white border-pink-600"
                            : idx === 1
                            ? "bg-pink-500 text-white border-pink-500"
                            : idx === 2
                            ? "bg-pink-400 text-white border-pink-400"
                            : "bg-pink-300 text-white border-pink-300"
                        }`}
                      >
                        {["🛒", "💳", "📦", "🚀"][idx]}
                      </motion.div>
                      <span className="mt-2 text-xs font-semibold text-pink-600 dark:text-pink-400">
                        Step {`0${idx + 1}`}
                      </span>
                    </div>
                    {idx < 3 && (
                      <div className="flex-1 h-2 bg-pink-100 dark:bg-pink-900 mx-2 rounded-full">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 0.7, delay: idx * 0.2 }}
                          className={`h-2 rounded-full ${
                            idx === 0
                              ? "bg-pink-600"
                              : idx === 1
                              ? "bg-pink-500"
                              : "bg-pink-400"
                          }`}
                        />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
                {[
                  // E-Commerce process steps
                  {
                    title: "Store Planning & Strategy",
                    description:
                      "We analyze your business goals and target market to plan your online store.",
                    activities: [
                      "Requirement Analysis",
                      "Platform Selection",
                      "Market Research",
                      "Goal Setting",
                    ],
                    icon: "🛒",
                    duration: "1-2 weeks",
                  },
                  {
                    title: "Design & Development",
                    description:
                      "Crafting a beautiful, functional storefront and integrating essential features.",
                    activities: [
                      "Theme Design",
                      "Payment Setup",
                      "Inventory Integration",
                      "Mobile Optimization",
                    ],
                    icon: "💳",
                    duration: "2-3 weeks",
                  },
                  {
                    title: "Launch & Marketing",
                    description:
                      "Deploying your store and implementing marketing strategies for growth.",
                    activities: [
                      "SEO Setup",
                      "Analytics",
                      "Email Campaigns",
                      "Social Media",
                    ],
                    icon: "📦",
                    duration: "2-3 weeks",
                  },
                  {
                    title: "Optimization & Support",
                    description:
                      "Continuous improvement and support to maximize sales and performance.",
                    activities: [
                      "Performance Monitoring",
                      "Feature Upgrades",
                      "A/B Testing",
                      "Technical Support",
                    ],
                    icon: "🚀",
                    duration: "Ongoing",
                  },
                ].map((process, idx) => (
                  <motion.div
                    key={idx}
                    variants={cardVariants}
                    whileHover="hover"
                    className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-pink-100 dark:border-pink-900 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center"
                  >
                    <div className="w-14 h-14 bg-pink-600 text-white rounded-full flex items-center justify-center text-3xl mb-4 shadow-lg">
                      {process.icon}
                    </div>
                    <div className="text-pink-600 dark:text-pink-400 font-bold text-sm mb-2">
                      {process.duration}
                    </div>
                    <h3 className="text-xl font-bold text-black dark:text-white mb-3">
                      {process.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {process.description}
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center mb-2">
                      {process.activities.map((activity, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-300 rounded-full text-xs font-medium border border-pink-200 dark:border-pink-800 mb-1"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Section 5: CTA & Next Steps for E-Commerce */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.div
              variants={fadeInUp}
              className="bg-gradient-to-r from-pink-600 to-pink-800 rounded-2xl p-12 text-white relative overflow-hidden"
            >
              <motion.div
                className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.4, 0.2, 0.4],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.h2
                variants={itemVariants}
                className="text-4xl lg:text-6xl font-bold mb-6 relative z-10"
              >
                Ready to Grow Your{" "}
                <span className="text-pink-300">Online Store?</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto relative z-10"
              >
                Let's discuss your e-commerce project and build a store that drives
                real business results
              </motion.p>
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-6 justify-center relative z-10"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 bg-white text-pink-600 hover:bg-pink-50 font-bold rounded-xl transition-all duration-300 text-lg shadow-2xl"
                  onClick={() => navigate("/contact")}
                >
                  Start Your Store
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 border-2 border-white text-white hover:bg-white/10 font-bold rounded-xl transition-all duration-300 text-lg backdrop-blur-sm"
                  onClick={() => navigate("/portfolio")}
                >
                  View Portfolio
                </motion.button>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/20 relative z-10"
              >
                {[
                  // E-Commerce CTA info
                  { icon: "💬", text: "Free Store Consultation" },
                  { icon: "⚡", text: "Quick Store Launch" },
                  { icon: "🎯", text: "Conversion Focused" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center space-x-3"
                  >
                    <div className="text-2xl">{item.icon}</div>
                    <div className="text-pink-100 font-medium">{item.text}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default EcommercePage;