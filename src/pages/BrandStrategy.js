import React from 'react';
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};
const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};
const cardVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
  hover: {
    y: -10,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  }
};
const fadeInUp = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

const BrandStrategyPage = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full min-h-screen bg-white dark:bg-black">
      {/* Section 1: Hero with Background Image for Brand Strategy */}
      <section className="relative w-screen h-screen m-0 p-0 overflow-hidden">
        <img
          src="/images/brand-hero.jpg"
          alt="Brand Strategy Hero"
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ filter: 'brightness(0.7)' }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-blue-900/40 to-black/80 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl z-5"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl z-5"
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
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-3 animate-pulse"></span>
              <span className="text-white font-medium text-lg">Brand Strategy</span>
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl font-extrabold text-white mb-6 leading-tight"
            >
              Build a
              <motion.span
                className="block bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                style={{ backgroundSize: '200% 200%' }}
              >
                Memorable Brand
              </motion.span>
              That Stands Out
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Strategic branding for freelancers and creatives to elevate your portfolio and attract ideal clients.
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
                Start Your Brand Project
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border-2 border-white text-white rounded-xl hover:bg-white/10 transition-all duration-300 font-bold text-lg backdrop-blur-sm"
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
              >
                View Our Work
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
      {/* Section: Image Left, Content Right for Brand Strategy */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="w-full flex justify-center">
              <img
                src="/images/brand-showcase.jpg"
                alt="Brand Strategy Showcase"
                className="rounded-3xl shadow-2xl w-full max-w-md object-cover border-4 border-blue-100 dark:border-blue-900"
                style={{ minHeight: '320px', background: '#e0e7ff' }}
              />
            </div>
            <div className="w-full">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium">Brand Strategy</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-bold text-black dark:text-white mb-6">
                Elevate Your Portfolio Presence
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-xl">
                We help freelancers and creatives define, position, and communicate their unique value through strategic branding.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Brand positioning & messaging
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Visual identity & logo design
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Portfolio storytelling & strategy
                </li>
              </ul>
              <div className="flex gap-4">
                <button
                  className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all duration-300"
                  onClick={() => navigate('/contact')}
                >
                  Get Started
                </button>
                <button
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all duration-300"
                  onClick={() => navigate('/portfolio')}
                >
                  See Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Section 2: Brand Strategy Services Showcase */}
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
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium">Brand Services</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Full-Spectrum <span className="text-blue-600 dark:text-blue-400">Brand Solutions</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                From strategy to identity, we deliver comprehensive brand services for freelancers and portfolios
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[ // Brand services
                {
                  icon: "🧭",
                  title: "Brand Positioning",
                  description: "Define your unique place in the market and attract your ideal clients",
                  features: ["Market Analysis", "Value Proposition", "Competitive Research", "Messaging"],
                  gradient: "from-blue-500 to-blue-600"
                },
                {
                  icon: "🎨",
                  title: "Visual Identity",
                  description: "Create a memorable logo and cohesive visual style for your portfolio",
                  features: ["Logo Design", "Color Palette", "Typography", "Brand Guidelines"],
                  gradient: "from-blue-600 to-blue-700"
                },
                {
                  icon: "📖",
                  title: "Storytelling",
                  description: "Craft compelling brand stories that connect with your audience",
                  features: ["Portfolio Narrative", "Content Strategy", "Copywriting", "Case Studies"],
                  gradient: "from-blue-700 to-blue-800"
                },
                {
                  icon: "📢",
                  title: "Brand Communication",
                  description: "Consistent messaging across all channels to build trust and recognition",
                  features: ["Social Media", "Email Campaigns", "Presentations", "Pitch Decks"],
                  gradient: "from-blue-800 to-blue-900"
                },
                {
                  icon: "🔍",
                  title: "Brand Audit",
                  description: "Evaluate and refine your brand for maximum impact",
                  features: ["Brand Review", "Feedback Analysis", "Rebranding", "Continuous Improvement"],
                  gradient: "from-blue-900 to-blue-950"
                },
                {
                  icon: "🛠️",
                  title: "Ongoing Support",
                  description: "Continuous brand updates and support to keep your portfolio fresh",
                  features: ["Design Refreshes", "Content Updates", "Performance Monitoring", "Brand Consulting"],
                  gradient: "from-blue-950 to-black"
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-500"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}></div>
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
      {/* Section 3: Brand Tools & Technology */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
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
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium">Brand Tools</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Powered by <span className="text-blue-600 dark:text-blue-400">Leading Brand Tools</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We use industry-standard tools to build, manage, and grow your brand presence
              </p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-16">
              {[ // Brand tools
                { name: "Figma", icon: "🎯", color: "bg-purple-100 dark:bg-purple-900/30" },
                { name: "Adobe Illustrator", icon: "🖌️", color: "bg-pink-100 dark:bg-pink-900/30" },
                { name: "Canva", icon: "🖼️", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Miro", icon: "🧩", color: "bg-green-100 dark:bg-green-900/30" },
                { name: "Notion", icon: "📝", color: "bg-gray-100 dark:bg-gray-900/30" },
                { name: "Google Fonts", icon: "🔤", color: "bg-orange-100 dark:bg-orange-900/30" },
                { name: "Behance", icon: "🅱️", color: "bg-blue-100 dark:bg-blue-900/30" },
                { name: "Pinterest", icon: "📌", color: "bg-red-100 dark:bg-red-900/30" },
                { name: "Mailchimp", icon: "🐵", color: "bg-yellow-100 dark:bg-yellow-900/30" },
                { name: "Buffer", icon: "📊", color: "bg-cyan-100 dark:bg-cyan-900/30" },
                { name: "Google Analytics", icon: "📈", color: "bg-green-100 dark:bg-green-900/30" },
                { name: "Slack", icon: "💬", color: "bg-purple-100 dark:bg-purple-900/30" }
              ].map((tool, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0], transition: { duration: 0.3 } }}
                  className={`${tool.color} rounded-2xl p-6 text-center group cursor-pointer border border-gray-200 dark:border-gray-700`}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {tool.icon}
                  </div>
                  <div className="font-semibold text-gray-800 dark:text-gray-200 text-sm">
                    {tool.name}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div
              variants={fadeInUp}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[ // Brand stats
                  { number: "100+", label: "Brands Built", icon: "🏆" },
                  { number: "98%", label: "Client Satisfaction", icon: "😊" },
                  { number: "A+", label: "Brand Impact", icon: "💡" },
                  { number: "24/7", label: "Support", icon: "🛡️" }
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
      {/* Section 4: Brand Strategy Process & Methodology */}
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
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium">Our Brand Process</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                How We <span className="text-blue-600 dark:text-blue-400">Build Brands</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                A proven, strategic approach that ensures your brand is authentic, memorable, and effective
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
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg border-4 ${idx === 0 ? 'bg-blue-600 text-white border-blue-600' : idx === 1 ? 'bg-blue-500 text-white border-blue-500' : idx === 2 ? 'bg-blue-400 text-white border-blue-400' : 'bg-blue-300 text-white border-blue-300'}`}
                      >
                        {['🧭', '🎨', '📖', '🔍'][idx]}
                      </motion.div>
                      <span className="mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400">Step {`0${idx + 1}`}</span>
                    </div>
                    {idx < 3 && (
                      <div className="flex-1 h-2 bg-blue-100 dark:bg-blue-900 mx-2 rounded-full">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '100%' }}
                          transition={{ duration: 0.7, delay: idx * 0.2 }}
                          className={`h-2 rounded-full ${idx === 0 ? 'bg-blue-600' : idx === 1 ? 'bg-blue-500' : 'bg-blue-400'}`}
                        />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
                {[ // Brand process steps
                  {
                    title: "Discovery & Positioning",
                    description: "We analyze your market, audience, and goals to define your brand's unique position.",
                    activities: ["Market Research", "Persona Creation", "Value Proposition", "Competitive Analysis"],
                    icon: "🧭",
                    duration: "1-2 weeks"
                  },
                  {
                    title: "Identity & Design",
                    description: "Crafting a visual identity and messaging that reflects your brand's personality.",
                    activities: ["Logo Design", "Color Palette", "Typography", "Messaging"],
                    icon: "🎨",
                    duration: "2-3 weeks"
                  },
                  {
                    title: "Storytelling & Communication",
                    description: "Developing brand stories and communication strategies to engage your audience.",
                    activities: ["Content Strategy", "Portfolio Narrative", "Copywriting", "Social Media"],
                    icon: "📖",
                    duration: "2-3 weeks"
                  },
                  {
                    title: "Audit & Optimization",
                    description: "Reviewing and refining your brand for ongoing growth and impact.",
                    activities: ["Brand Audit", "Feedback Analysis", "Rebranding", "Continuous Improvement"],
                    icon: "🔍",
                    duration: "1-2 weeks"
                  }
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
                    <div className="text-blue-600 dark:text-blue-400 font-bold text-sm mb-2">{process.duration}</div>
                    <h3 className="text-xl font-bold text-black dark:text-white mb-3">{process.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{process.description}</p>
                    <div className="flex flex-wrap gap-2 justify-center mb-2">
                      {process.activities.map((activity, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium border border-blue-200 dark:border-blue-800 mb-1">{activity}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Section 5: CTA & Next Steps for Brand Strategy */}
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
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.h2
                variants={itemVariants}
                className="text-4xl lg:text-6xl font-bold mb-6 relative z-10"
              >
                Ready to Build a <span className="text-blue-300">Standout Brand?</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto relative z-10"
              >
                Let's collaborate to create a brand that sets you apart and drives real results for your freelance business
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
                  Start Your Brand Project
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
                {[ // Brand CTA info
                  { icon: "💬", text: "Free Brand Consultation" },
                  { icon: "⚡", text: "Quick Brand Turnaround" },
                  { icon: "🎯", text: "Strategic Solutions" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-center space-x-3">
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

export default BrandStrategyPage;