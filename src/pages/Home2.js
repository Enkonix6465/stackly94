import React from "react";
import { useNavigate } from "react-router-dom";
import videohero from "../images/service-2.mp4";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const featuresData = {
  en: [
    { icon: "🚀", title: "Rapid Execution", description: "Quick turnaround without compromising quality. Agile methodology for fast, iterative results." },
    { icon: "🎨", title: "Pixel Perfect", description: "Meticulous attention to detail ensuring every pixel aligns with your brand vision." },
    { icon: "⚡", title: "Performance First", description: "Lightning-fast solutions optimized for speed, SEO, and user experience." },
    { icon: "🛡️", title: "Future Proof", description: "Scalable architecture and clean code that grows with your business needs." },
    { icon: "📱", title: "Responsive Design", description: "Flawless experience across all devices, from mobile to desktop." },
    { icon: "🔧", title: "Ongoing Support", description: "Continuous maintenance and updates to keep your project running smoothly." }
  ],
  ar: [
    { icon: "🚀", title: "تنفيذ سريع", description: "إنجاز سريع دون المساس بالجودة. منهجية أجايل لنتائج سريعة ومتكررة." },
    { icon: "🎨", title: "دقة التصميم", description: "اهتمام دقيق بالتفاصيل لضمان توافق كل عنصر مع رؤية علامتك التجارية." },
    { icon: "⚡", title: "الأداء أولاً", description: "حلول سريعة ومحسنة للسرعة وتحسين محركات البحث وتجربة المستخدم." },
    { icon: "🛡️", title: "جاهزية للمستقبل", description: "هندسة قابلة للتوسع وكود نظيف ينمو مع احتياجات عملك." },
    { icon: "📱", title: "تصميم متجاوب", description: "تجربة سلسة عبر جميع الأجهزة من الجوال إلى سطح المكتب." },
    { icon: "🔧", title: "دعم مستمر", description: "صيانة وتحديثات مستمرة لضمان تشغيل مشروعك بسلاسة." }
  ],
  he: [
    { icon: "🚀", title: "ביצוע מהיר", description: "השלמה מהירה ללא פשרות באיכות. מתודולוגיה אג'ילית לתוצאות מהירות וחוזרות." },
    { icon: "🎨", title: "דיוק פיקסלים", description: "תשומת לב קפדנית לפרטים כדי שכל פיקסל יתאים לחזון המותג שלך." },
    { icon: "⚡", title: "ביצועים תחילה", description: "פתרונות מהירים ומותאמים למהירות, SEO וחוויית משתמש." },
    { icon: "🛡️", title: "מוכן לעתיד", description: "ארכיטקטורה מדרגת וקוד נקי שגדל עם צרכי העסק שלך." },
    { icon: "📱", title: "עיצוב רספונסיבי", description: "חוויית משתמש מושלמת בכל המכשירים, ממובייל ועד דסקטופ." },
    { icon: "🔧", title: "תמיכה מתמשכת", description: "תחזוקה ועדכונים שוטפים לשמירה על פעילות תקינה של הפרויקט שלך." }
  ]
};

const stepsData = {
  en: [
    { phase: "01", title: "Discovery & Strategy", description: "We dive deep into your business goals, target audience, and project requirements to create a solid foundation.", activities: ["Requirement Analysis", "Market Research", "Project Planning"], icon: "🔍" },
    { phase: "02", title: "Design & Prototyping", description: "Transforming ideas into visual concepts with wireframes, mockups, and interactive prototypes.", activities: ["Wireframing", "UI Design", "Prototype Testing"], icon: "🎨" },
    { phase: "03", title: "Development & Implementation", description: "Bringing designs to life with clean, efficient code and robust technical solutions.", activities: ["Frontend Development", "Backend Integration", "Quality Assurance"], icon: "⚡" },
    { phase: "04", title: "Launch & Growth", description: "Deploying your project and implementing strategies for continuous improvement and growth.", activities: ["Deployment", "Performance Monitoring", "Optimization"], icon: "🚀" }
  ],
  ar: [
    { phase: "01", title: "الاكتشاف والاستراتيجية", description: "نغوص في أهداف عملك والجمهور المستهدف ومتطلبات المشروع لإنشاء أساس قوي.", activities: ["تحليل المتطلبات", "بحث السوق", "تخطيط المشروع"], icon: "🔍" },
    { phase: "02", title: "التصميم والنمذجة الأولية", description: "تحويل الأفكار إلى مفاهيم بصرية باستخدام التصاميم التخطيطية والنماذج التفاعلية.", activities: ["تصميم تخطيطي", "تصميم واجهة المستخدم", "اختبار النموذج الأولي"], icon: "🎨" },
    { phase: "03", title: "التطوير والتنفيذ", description: "تحويل التصاميم إلى واقع بكود نظيف وحلول تقنية قوية.", activities: ["تطوير الواجهة الأمامية", "تكامل الخلفية", "ضمان الجودة"], icon: "⚡" },
    { phase: "04", title: "الإطلاق والنمو", description: "نشر المشروع وتطبيق استراتيجيات التحسين المستمر والنمو.", activities: ["النشر", "مراقبة الأداء", "التحسين"], icon: "🚀" }
  ],
  he: [
    { phase: "01", title: "גילוי ואסטרטגיה", description: "נכנסים לעומק המטרות העסקיות, קהל היעד ודרישות הפרויקט כדי ליצור בסיס מוצק.", activities: ["ניתוח דרישות", "מחקר שוק", "תכנון פרויקט"], icon: "🔍" },
    { phase: "02", title: "עיצוב ואבטיפוס", description: "הפיכת רעיונות לקונספטים חזותיים עם סקיצות, דגמים אינטראקטיביים ואבטיפוס.", activities: ["סקיצות", "עיצוב ממשק משתמש", "בדיקות אבטיפוס"], icon: "🎨" },
    { phase: "03", title: "פיתוח ויישום", description: "הפיכת עיצובים למציאות עם קוד נקי ופתרונות טכנולוגיים חזקים.", activities: ["פיתוח צד לקוח", "אינטגרציית צד שרת", "בדיקות איכות"], icon: "⚡" },
    { phase: "04", title: "השקה וצמיחה", description: "העלאת הפרויקט לאוויר ויישום אסטרטגיות לשיפור וצמיחה מתמשכים.", activities: ["השקה", "מעקב ביצועים", "אופטימיזציה"], icon: "🚀" }
  ]
};

const technologies = {
  "Frontend": [
    { name: "React", level: 95, logo: "⚛️" },
    { name: "Next.js", level: 90, logo: "▲" },
    { name: "TypeScript", level: 88, logo: "📘" },
    { name: "Tailwind CSS", level: 92, logo: "🎨" }
  ],
  "Backend": [
    { name: "Node.js", level: 85, logo: "🟢" },
    { name: "Python", level: 82, logo: "🐍" },
    { name: "PostgreSQL", level: 80, logo: "🐘" },
    { name: "MongoDB", level: 78, logo: "🍃" }
  ],
  "Tools": [
    { name: "Git", level: 90, logo: "📚" },
    { name: "Figma", level: 88, logo: "🎯" },
    { name: "Docker", level: 75, logo: "🐳" },
    { name: "AWS", level: 72, logo: "☁️" }
  ]
};

// Translation object for multi-language support
const translations = {
  en: {
    heroTitle: "Digital Solutions You Can Trust",
    heroSubtitle: "Building modern web experiences with cutting-edge technology and proven methodologies.",
    ctaTitle: "Ready to Start Your Project?",
    ctaDesc: "Contact me for a consultation tailored to your specific needs and goals.",
    ctaButton: "Schedule Consultation"
  },
  ar: {
    heroTitle: "حلول رقمية يمكنك الثقة بها",
    heroSubtitle: "بناء تجارب ويب حديثة باستخدام تقنيات متطورة ومنهجيات مُثبتة.",
    ctaTitle: "مستعد لبدء مشروعك؟",
    ctaDesc: "اتصل بي للحصول على استشارة مصممة لاحتياجاتك وأهدافك المحددة.",
    ctaButton: "جدولة استشارة"
  },
  he: {
    heroTitle: "פתרונות דיגיטליים שאתה יכול לסמוך עליהם",
    heroSubtitle: "בניית חוויות אינטרנט מודרניות עם טכנולוגיה מתקדמת ושיטות מוכחות.",
    ctaTitle: "מוכן להתחיל את הפרויקט שלך?",
    ctaDesc: "צור קשר איתי לייעוץ המותאם לצרכים וליעדים הספציפיים שלך.",
    ctaButton: "תזמן ייעוץ"
  }
};

const Home2 = () => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  const t = translations[language] || translations.en;
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const handleLanguageChange = (event) => {
      setLanguage(event.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange);
    };
  }, []);

  return (
    <div dir={language === 'ar' || language === 'he' ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative w-screen h-screen m-0 p-0">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src={videohero}
          autoPlay
          loop
          muted
        />
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center z-10 px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">{t.heroTitle}</h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto">{t.heroSubtitle}</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-blue-700 dark:text-blue-300 font-medium text-sm">Why Choose Me</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mb-6">
              Built for <span className="text-blue-600 dark:text-blue-400">Modern Demands</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Delivering exceptional digital experiences with cutting-edge technology and proven methodologies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuresData[language].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-500 hover:shadow-xl"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-black dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>

                <div className="mt-6 w-12 h-1 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-blue-400 font-semibold tracking-wide uppercase">
              My Process
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6">
              How We Bring <span className="text-blue-400">Ideas to Life</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              A structured approach ensuring quality, efficiency, and outstanding results at every stage
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-blue-500/50 transform lg:-translate-x-1/2"></div>

            <div className="space-y-12 lg:space-y-24">
              {stepsData[language].map((step, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col lg:flex-row items-start gap-8 group ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 group-hover:border-blue-500 transition-all duration-500">
                      <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
                        <span className="text-blue-400 font-bold text-sm">Phase {step.phase}</span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                        <span className="text-3xl mr-3">{step.icon}</span>
                        {step.title}
                      </h3>

                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {step.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {step.activities.map((activity, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-700/50 rounded-full text-sm text-gray-300 border border-gray-600"
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-6 lg:left-1/2 transform -translate-x-1/2 -translate-y-4 z-20">
                    <div className="w-12 h-12 bg-gray-800 border-4 border-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 group-hover:bg-blue-500 transition-all duration-300 shadow-lg shadow-blue-500/25">
                      {step.phase}
                    </div>
                  </div>

                  <div className="lg:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-semibold tracking-wide uppercase">
              Technologies
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mb-6">
              My <span className="text-blue-600 dark:text-blue-400">Tech Stack</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Mastering modern technologies to build scalable, performant, and maintainable solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {Object.entries(technologies).map(([category, techs]) => (
              <div key={category} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl font-bold text-black dark:text-white mb-6 text-center">
                  {category}
                </h3>

                <div className="space-y-6">
                  {techs.map((tech) => (
                    <div key={tech.name} className="group">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-lg group-hover:scale-110 transition-transform duration-300">
                            {tech.logo}
                          </div>
                          <span className="font-semibold text-black dark:text-white">{tech.name}</span>
                        </div>
                        <span className="text-sm font-bold text-gray-600 dark:text-gray-300">{tech.level}%</span>
                      </div>

                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg"
                          style={{ width: `${tech.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-black dark:text-white mb-8 text-center">
              Additional Skills & Expertise
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                "UI/UX Design", "Responsive Design", "REST APIs", "GraphQL",
                "Testing", "DevOps", "Agile", "Scrum", "CI/CD", "Performance",
                "Accessibility", "SEO"
              ].map((skill) => (
                <div
                  key={skill}
                  className="bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-500 hover:text-white rounded-xl p-4 text-center transition-all duration-300 cursor-pointer group"
                >
                  <span className="font-medium text-sm group-hover:scale-110 transition-transform duration-300 block">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-4 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-2xl">
                🏆
              </div>
              <div className="text-left">
                <h4 className="font-bold text-black dark:text-white">Certified Professional</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Continuously learning and certified in latest technologies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">{language === 'en' ? 'Ways to Support Your Business' : language === 'ar' ? 'طرق دعم عملك' : 'דרכים לתמוך בעסק שלך'}</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              {language === 'en' ? 'My freelance and portfolio services combine industry knowledge, cutting-edge technology, and innovation to guide you toward a brighter and greater future.' : language === 'ar' ? 'تجمع خدماتي المستقلة وخدمات البورتفوليو بين المعرفة الصناعية والتكنولوجيا الحديثة والابتكار لتوجيهك نحو مستقبل أكثر إشراقًا وعظمة.' : 'שירותי הפרילנס והפורטפוליו שלי משלבים ידע תעשייתי, טכנולוגיה מתקדמת וחדשנות כדי להוביל אותך לעתיד טוב ומוצלח יותר.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {/* Web Strategy & Planning */}
            <div className="bg-gray-800 rounded-2xl p-8 shadow-lg flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4 text-2xl text-white">💡</div>
                <h3 className="text-xl font-bold mb-2 text-white">{language === 'en' ? 'Web Strategy & Planning' : language === 'ar' ? 'استراتيجية وتخطيط الويب' : 'אסטרטגיית ותכנון אתרים'}</h3>
                <p className="text-gray-300 mb-4">{language === 'en' ? 'Expert guidance to develop a comprehensive web strategy tailored to your business goals.' : language === 'ar' ? 'إرشاد خبير لتطوير استراتيجية ويب شاملة مصممة لأهداف عملك.' : 'הכוונה מקצועית לפיתוח אסטרטגיית אתרים מקיפה המותאמת למטרות העסק שלך.'}</p>
                <ul className="list-disc pl-6 text-gray-400 mb-2">
                  <li>{language === 'en' ? 'In-depth analysis of your business objectives and market position.' : language === 'ar' ? 'تحليل متعمق لأهداف عملك وموقعك في السوق.' : 'ניתוח מעמיק של מטרות העסק שלך ומעמדו בשוק.'}</li>
                  <li>{language === 'en' ? 'Development of actionable roadmaps for online growth.' : language === 'ar' ? 'تطوير خرائط طريق قابلة للتنفيذ للنمو عبر الإنترنت.' : 'פיתוח מפת דרכים מעשית לצמיחה אונליין.'}</li>
                  <li>{language === 'en' ? 'Consultation on digital trends and best practices.' : language === 'ar' ? 'استشارة حول الاتجاهات الرقمية وأفضل الممارسات.' : 'ייעוץ על מגמות דיגיטליות ושיטות עבודה מומלצות.'}</li>
                </ul>
              </div>
            </div>
            {/* UI/UX Design */}
            <div className="bg-blue-600 rounded-2xl p-8 shadow-lg flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 text-2xl text-blue-600">🎨</div>
                <h3 className="text-xl font-bold mb-2 text-white">{language === 'en' ? 'UI/UX Design' : language === 'ar' ? 'تصميم واجهات المستخدم وتجربة المستخدم' : 'עיצוב UI/UX'}</h3>
                <p className="text-white mb-4">{language === 'en' ? 'Creating intuitive, engaging user experiences that drive results.' : language === 'ar' ? 'إنشاء تجارب مستخدم بديهية وجذابة تحقق النتائج.' : 'יצירת חוויות משתמש אינטואיטיביות ומרתקות שמביאות תוצאות.'}</p>
                <ul className="list-disc pl-6 text-blue-100 mb-2">
                  <li>{language === 'en' ? 'Wireframing and prototyping for clear design direction.' : language === 'ar' ? 'تصميم تخطيطي ونمذجة أولية لتوجيه تصميم واضح.' : 'סקיצות ואבטיפוס לכיוון עיצוב ברור.'}</li>
                  <li>{language === 'en' ? 'User research and usability testing for optimal results.' : language === 'ar' ? 'بحث المستخدم واختبار قابلية الاستخدام لتحقيق أفضل النتائج.' : 'מחקר משתמשים ובדיקות שמישות לתוצאות מיטביות.'}</li>
                  <li>{language === 'en' ? 'Design systems for consistent branding and scalability.' : language === 'ar' ? 'أنظمة تصميم لضمان اتساق العلامة التجارية وقابلية التوسع.' : 'מערכות עיצוב למיתוג עקבי וליכולת מדרוג.'}</li>
                </ul>
              </div>
            </div>
            {/* Brand Development */}
            <div className="bg-blue-600 rounded-2xl shadow-lg p-8 text-white">
              <h3 className="text-xl font-semibold mb-4">{language === 'en' ? 'Brand Development' : language === 'ar' ? 'تطوير العلامة التجارية' : 'פיתוח מותג'}</h3>
              <p className="mb-4">{language === 'en' ? 'Building strong, memorable brands with effective visual identity and messaging.' : language === 'ar' ? 'بناء علامات تجارية قوية ولا تُنسى بهوية بصرية ورسائل فعالة.' : 'בניית מותגים חזקים ובלתי נשכחים עם זהות חזותית ומסרים אפקטיביים.'}</p>
              <ul className="list-disc list-inside mb-2">
                <li>{language === 'en' ? 'Logo and identity design for unique brand presence.' : language === 'ar' ? 'تصميم الشعار والهوية لوجود علامة تجارية فريدة.' : 'עיצוב לוגו וזהות לנוכחות מותג ייחודית.'}</li>
                <li>{language === 'en' ? 'Content strategy and messaging for audience engagement.' : language === 'ar' ? 'استراتيجية المحتوى والرسائل لجذب الجمهور.' : 'אסטרטגיית תוכן ומסרים למעורבות קהל.'}</li>
                <li>{language === 'en' ? 'Brand guidelines for consistency across platforms.' : language === 'ar' ? 'إرشادات العلامة التجارية لضمان الاتساق عبر المنصات.' : 'הנחיות מותג לעקביות בכל הפלטפורמות.'}</li>
              </ul>
            </div>
            {/* Custom Web Development */}
            <div className="bg-gray-800 rounded-2xl p-8 shadow-lg flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4 text-2xl text-white">🛠️</div>
                <h3 className="text-xl font-bold mb-2 text-white">{language === 'en' ? 'Custom Web Development' : language === 'ar' ? 'تطوير مواقع مخصص' : 'פיתוח אתרים מותאם אישית'}</h3>
                <p className="text-gray-300 mb-4">{language === 'en' ? 'Fast, scalable, and secure web solutions using the latest technologies.' : language === 'ar' ? 'حلول ويب سريعة وقابلة للتوسع وآمنة باستخدام أحدث التقنيات.' : 'פתרונות אתרים מהירים, מדרגים ובטוחים באמצעות הטכנולוגיות החדשות ביותר.'}</p>
                <ul className="list-disc pl-6 text-gray-400 mb-2">
                  <li>{language === 'en' ? 'Full-stack development for robust, scalable sites.' : language === 'ar' ? 'تطوير متكامل لمواقع قوية وقابلة للتوسع.' : 'פיתוח מלא לאתרים חזקים ומדרגים.'}</li>
                  <li>{language === 'en' ? 'API integration and automation for business efficiency.' : language === 'ar' ? 'تكامل API وأتمتة لزيادة كفاءة الأعمال.' : 'אינטגרציית API ואוטומציה ליעילות עסקית.'}</li>
                  <li>{language === 'en' ? 'Ongoing support and maintenance for peace of mind.' : language === 'ar' ? 'دعم وصيانة مستمرة لراحة البال.' : 'תמיכה ותחזוקה שוטפת לשקט נפשי.'}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">{t.ctaTitle}</h2>
          <p className="text-lg mb-8">
            {t.ctaDesc}
          </p>
          <button 
            className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-full shadow-lg hover:bg-blue-50 transition-all duration-300"
            onClick={() => navigate("/contact")}
          >
            {t.ctaButton}
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home2;