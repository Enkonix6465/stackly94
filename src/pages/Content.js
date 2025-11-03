import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import video from "../images/service-4.mp4";
import image from "../images/ser4.jpg"

// Animation variants (unchanged)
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

const ContentCreationPage = () => {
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
      {/* Section 1: Hero with Background Video for Content Creation */}
      <section className="relative w-screen h-screen m-0 p-0 overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={video} type="video/mp4" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-black"></div>
        </video>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-blue-900/40 to-black/80 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
       
        <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-6xl"
          >
           
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl font-extrabold text-white mb-6 leading-tight"
            >
              Creative
              <motion.span
                className="block bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent"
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
                Content
              </motion.span>
              That Engages
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Expert content creation services for freelancers, agencies, and
              creative businesses to boost your brand and connect with your
              audience.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-6 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 font-bold text-lg shadow-2xl shadow-blue-600/30"
                onClick={() => navigate("/contact")}
              >
                Start Your Project
              </motion.button>
              
            </motion.div>
          </motion.div>
        </div>
        
      </section>

      {/* Section: Image Left, Content Right for Content Creation - Updated Colors */}
      <section className="py-20 bg-blue-50 dark:bg-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="w-full flex justify-center">
              <img
                src={image}
                alt="Content Creation Showcase"
                className="rounded-3xl shadow-2xl w-full max-w-md object-cover border-4 border-blue-100 dark:border-blue-800"
                style={{ minHeight: "320px", background: "#dbeafe" }}
              />
            </div>
            <div className="w-full">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium">
                  Content Creation
                </span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-bold text-black dark:text-white mb-6">
                Content That Tells Your Story
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-xl">
                We craft compelling content for websites, blogs, social media, and
                more—designed to engage, inform, and convert your audience.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Website & landing page copy
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Blog articles & thought leadership
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Social media content & campaigns
                </li>
              </ul>
              <div className="flex gap-4">
                <button
                  className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all duration-300"
                  onClick={() => navigate("/contact")}
                >
                  Get Started
                </button>
                <button
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300"
                  onClick={() => navigate("/portfolio")}
                >
                  See Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Content Creation Services Showcase - Updated Colors */}
      <section id="services" className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium">
                  Content Services
                </span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Full-Spectrum{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Content Solutions
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                From strategy to creation, we deliver comprehensive content
                services tailored to your brand
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                // Content services
                {
                  icon: "✍️",
                  title: "Copywriting",
                  description:
                    "Persuasive website and landing page copy that drives action",
                  features: [
                    "Brand Messaging",
                    "SEO Copy",
                    "Product Descriptions",
                    "Ad Copy",
                  ],
                  gradient: "from-blue-500 to-blue-600",
                },
                {
                  icon: "📰",
                  title: "Blog & Article Writing",
                  description:
                    "Engaging blog posts and articles for thought leadership",
                  features: [
                    "Research",
                    "Editing",
                    "SEO Optimization",
                    "Content Strategy",
                  ],
                  gradient: "from-blue-600 to-blue-700",
                },
                {
                  icon: "📱",
                  title: "Social Media Content",
                  description: "Creative posts and campaigns for all platforms",
                  features: [
                    "Content Calendars",
                    "Graphics",
                    "Hashtag Strategy",
                    "Analytics",
                  ],
                  gradient: "from-blue-700 to-blue-800",
                },
                {
                  icon: "🎥",
                  title: "Video & Multimedia",
                  description:
                    "Video scripts, editing, and multimedia storytelling",
                  features: [
                    "Scriptwriting",
                    "Editing",
                    "Storyboarding",
                    "Publishing",
                  ],
                  gradient: "from-blue-800 to-blue-900",
                },
                {
                  icon: "🔍",
                  title: "SEO Content",
                  description:
                    "Content optimized for search engines and discoverability",
                  features: [
                    "Keyword Research",
                    "On-Page SEO",
                    "Link Building",
                    "Analytics",
                  ],
                  gradient: "from-blue-900 to-blue-950",
                },
                {
                  icon: "🛠️",
                  title: "Ongoing Support",
                  description:
                    "Continuous updates and support to keep your content fresh",
                  features: [
                    "Content Updates",
                    "Performance Monitoring",
                    "Strategy Reviews",
                    "Technical Support",
                  ],
                  gradient: "from-blue-950 to-black",
                },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-500"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}
                  ></div>
                  <motion.div
                    className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300"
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
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.div
                    className="w-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full group-hover:w-full transition-all duration-500 delay-200"
                    whileHover={{ width: "100%" }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Content Creation Technology Stack - Updated Colors */}
      <section className="py-20 bg-blue-50 dark:bg-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium">
                  Content Tools
                </span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Built with{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Modern Content Tools
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Leveraging the best platforms and tools to deliver creative,
                engaging, and effective content
              </p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-16">
              {[
                // Content tech stack
                {
                  name: "WordPress",
                  icon: "📝",
                  color: "bg-blue-100 dark:bg-blue-900/30",
                },
                { name: "Canva", icon: "🎨", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Figma", icon: "🎯", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Google Docs", icon: "📄", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Grammarly", icon: "🧠", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Hootsuite", icon: "📱", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Adobe CC", icon: "🖌️", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Buffer", icon: "📊", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Notion", icon: "🗒️", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Trello", icon: "📋", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Slack", icon: "💬", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Git", icon: "📚", color: "bg-blue-100 dark:bg-blue-900/30" },
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.3 },
                  }}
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
                  // Content stats
                  { number: "100%", label: "Original Content", icon: "✍️" },
                  { number: "24/7", label: "Support", icon: "🛡️" },
                  { number: "A+", label: "Quality Grade", icon: "🏆" },
                  { number: "99.9%", label: "On-Time Delivery", icon: "⚡" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="group"
                  >
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-2xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                      {stat.icon}
                    </div>
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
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

      {/* Section 4: Content Creation Process & Methodology - Updated Colors */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium">
                  Our Process
                </span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                How We{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Create Content
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                A proven, creative approach that ensures your content project
                succeeds from planning to publishing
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
                            ? "bg-blue-600 text-white border-blue-600"
                            : idx === 1
                            ? "bg-blue-500 text-white border-blue-500"
                            : idx === 2
                            ? "bg-blue-400 text-white border-blue-400"
                            : "bg-blue-300 text-white border-blue-300"
                        }`}
                      >
                        {["✍️", "📰", "📱", "🚀"][idx]}
                      </motion.div>
                      <span className="mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                        Step {`0${idx + 1}`}
                      </span>
                    </div>
                    {idx < 3 && (
                      <div className="flex-1 h-2 bg-blue-100 dark:bg-blue-900/30 mx-2 rounded-full">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 0.7, delay: idx * 0.2 }}
                          className={`h-2 rounded-full ${
                            idx === 0
                              ? "bg-blue-600"
                              : idx === 1
                              ? "bg-blue-500"
                              : "bg-blue-400"
                          }`}
                        />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
                {[
                  // Content process steps
                  {
                    title: "Content Planning & Strategy",
                    description:
                      "We analyze your brand and audience to plan your content calendar and messaging.",
                    activities: ["Research", "Strategy", "Calendar", "Goal Setting"],
                    icon: "✍️",
                    duration: "1-2 weeks",
                  },
                  {
                    title: "Creation & Design",
                    description:
                      "Crafting engaging copy, visuals, and multimedia content for all platforms.",
                    activities: ["Copywriting", "Design", "Video", "Editing"],
                    icon: "📰",
                    duration: "2-3 weeks",
                  },
                  {
                    title: "Publishing & Promotion",
                    description:
                      "Publishing your content and promoting it for maximum reach and engagement.",
                    activities: ["Publishing", "SEO", "Social Media", "Email"],
                    icon: "📱",
                    duration: "2-3 weeks",
                  },
                  {
                    title: "Optimization & Support",
                    description:
                      "Continuous improvement and support to maximize content impact and ROI.",
                    activities: [
                      "Performance Monitoring",
                      "Content Updates",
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
                    className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-blue-100 dark:border-blue-900 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center"
                  >
                    <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center text-3xl mb-4 shadow-lg">
                      {process.icon}
                    </div>
                    <div className="text-blue-600 dark:text-blue-400 font-bold text-sm mb-2">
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
                          className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium border border-blue-200 dark:border-blue-800 mb-1"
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

      {/* Section 5: CTA & Next Steps for Content Creation - Updated Colors */}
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
              className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-white relative overflow-hidden"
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
                Ready to Elevate Your{" "}
                <span className="text-blue-300">Content?</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto relative z-10"
              >
                Let's discuss your content creation project and build a strategy
                that drives real engagement and results
              </motion.p>
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-6 justify-center relative z-10"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-xl transition-all duration-300 text-lg shadow-2xl"
                  onClick={() => navigate("/contact")}
                >
                  Start Your Project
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
                  // Content CTA info
                  { icon: "💬", text: "Free Content Consultation" },
                  { icon: "⚡", text: "Quick Turnaround" },
                  { icon: "🎯", text: "Strategy Focused" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center space-x-3"
                  >
                    <div className="text-2xl">{item.icon}</div>
                    <div className="text-blue-100 font-medium">{item.text}</div>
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

export default ContentCreationPage;