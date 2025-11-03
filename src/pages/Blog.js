import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import video from "../images/service-5.mp4";
import { useNavigate } from "react-router-dom";
import image1 from "../images/ser1.jpg"
import image2 from "../images/ser3.jpg"
import image3 from "../images/ser4.jpg"
import image4 from "../images/about-2.jpg"
import ser3 from "../images/ser2.jpg"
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
  hidden: { y: 20, opacity: 0 },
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
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
  hover: {
    y: -8,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  }
};

const fadeInUp = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

// Translations object for multi-language support
const translations = {
  en: {
    // Hero Section
    heroTitle: "Insights & Inspiration for Creatives",
    heroSubtitle: "Explore tips, stories, and resources to help you grow your freelance business and creative portfolio.",
    
    // Articles Section
    featuredArticlesTitle: "Featured Portfolio Articles",
    articlesData: [
      {
        title: "How to Build a Standout Portfolio Website",
        description: "Discover the essential elements and design tips for creating a portfolio that gets you noticed."
      },
      {
        title: "Freelance Success: Finding Your Niche",
        description: "Learn how to identify your strengths and carve out a profitable niche in the freelance market."
      },
      {
        title: "Client Communication: Keys to Long-Term Relationships",
        description: "Master the art of clear, professional communication to keep clients coming back."
      }
    ],
    readMore: "Read More →",
    
    // Case Studies Section
    caseStudiesTitle: "Recent Freelance Projects",
    caseStudies: [
      {
        title: "E-Commerce Platform Launch",
        date: "October 2025",
        category: "Web Development",
        description: "Designed and developed a modern e-commerce site for a growing fashion brand, boosting online sales by 40%.",
        stats: {
          "Client": "Fashionista Co.",
          "Value": "$120K",
          "Duration": "3 months"
        }
      },
      {
        title: "Brand Identity Refresh",
        date: "September 2025",
        category: "Brand Strategy",
        description: "Revamped the visual identity and messaging for a tech startup, resulting in increased brand recognition and engagement.",
        stats: {
          "Client": "TechNova",
          "Impact": "+60% Engagement",
          "Duration": "2 months"
        }
      },
      {
        title: "UI/UX for Mobile Banking App",
        date: "August 2025",
        category: "UI/UX Design",
        description: "Created intuitive user flows and interfaces for a mobile banking app, improving user satisfaction and retention.",
        stats: {
          "Client": "Bankly",
          "Retention": "+25%",
          "Duration": "4 months"
        }
    }
    ],
    viewCaseDetails: "View Project Details →",
    
    // Events Section
    eventsTitle: "Upcoming Creative Events",
    eventsSubtitle: "Join workshops and webinars to boost your freelance skills",
    events: [
      {
        title: "Portfolio Review Webinar",
        date: "November 10, 2025",
        location: "Online",
        category: "Portfolio"
      },
      {
        title: "Freelance Business Bootcamp",
        date: "December 2, 2025",
        location: "Online",
        category: "Business"
      },
      {
        title: "Design Trends 2026",
        date: "January 15, 2026",
        location: "New York, NY",
        category: "Design"
      }
    ],
    registerNow: "Register Now",
    
    // Blog Content
    caseEvaluationTitle: "Project Discovery: Building a Strong Foundation",
    caseEvaluationText1: "Every successful freelance project starts with a clear understanding of client goals and requirements. I conduct thorough discovery sessions to identify opportunities and challenges.",
    caseEvaluationText2: "This phase includes research, brainstorming, and planning to ensure the project aligns with your vision and objectives.",
    
    legalStrategyTitle: "Creative Strategy: Mapping Your Path to Success",
    legalStrategyText1: "With a solid foundation, I develop a creative strategy tailored to your brand and audience. This involves design concepts, technical planning, and feedback loops for optimal results.",
    legalStrategyText2: "Transparent communication and collaboration are key throughout this process, ensuring your input shapes the final outcome.",
    
    caseResolutionTitle: "Project Delivery: Achieving Impactful Results",
    caseResolutionText1: "The final phase focuses on delivering the finished product and ensuring it meets your expectations. I provide support for launch, implementation, and future updates.",
    caseResolutionText2: "After delivery, I review project outcomes and gather feedback to improve future work and client satisfaction.",
    
    // CTA Section
    ctaTitle: "Ready to Grow Your Portfolio?",
    ctaText: "Let's work together to create stunning projects and elevate your freelance business.",
    ctaButton: "Start Your Project"
  },
  ar: {
    // Hero Section
    heroTitle: "رؤى وإلهام للمبدعين",
    heroSubtitle: "استكشف النصائح والقصص والموارد لمساعدتك على تنمية عملك الحر ومحفظتك الإبداعية.",
    
    // Articles Section
    featuredArticlesTitle: "مقالات المحفظة المميزة",
    articlesData: [
      {
        title: "كيفية بناء موقع محفظة متميز",
        description: "اكتشف العناصر الأساسية ونصائح التصميم لإنشاء محفظة تجذب الانتباه."
      },
      {
        title: "نجاح العمل الحر: إيجاد تخصصك",
        description: "تعلم كيفية تحديد نقاط قوتك وخلق مكانة مربحة في سوق العمل الحر."
      },
      {
        title: "تواصل العملاء: مفاتيح العلاقات طويلة الأمد",
        description: "أتقن فن التواصل الواضح والمهني للحفاظ على عودة العملاء."
      }
    ],
    readMore: "اقرأ المزيد ←",
    
    // Case Studies Section
    caseStudiesTitle: "مشاريع العمل الحر الحديثة",
    caseStudies: [
      {
        title: "إطلاق منصة التجارة الإلكترونية",
        date: "أكتوبر 2025",
        category: "تطوير الويب",
        description: "تصميم وتطوير موقع تجارة إلكترونية حديث لعلامة أزياء ناشئة، مما زاد المبيعات عبر الإنترنت بنسبة 40٪.",
        stats: {
          "العميل": "Fashionista Co.",
          "القيمة": "$120K",
          "المدة": "3 أشهر"
        }
      },
      {
        title: "تجديد الهوية البصرية",
        date: "سبتمبر 2025",
        category: "استراتيجية العلامة التجارية",
        description: "إعادة تصميم الهوية البصرية والرسائل لشركة ناشئة في التكنولوجيا، مما أدى إلى زيادة الاعتراف بالعلامة التجارية والمشاركة.",
        stats: {
          "العميل": "TechNova",
          "التأثير": "+60% مشاركة",
          "المدة": "2 أشهر"
        }
      },
      {
        title: "واجهة المستخدم وتجربته لتطبيق البنك المحمول",
        date: "أغسطس 2025",
        category: "تصميم واجهة المستخدم",
        description: "إنشاء مسارات مستخدم وواجهات بديهية لتطبيق بنكي محمول، مما حسن رضا المستخدمين والاحتفاظ بهم.",
        stats: {
          "العميل": "Bankly",
          "الاحتفاظ": "+25%",
          "المدة": "4 أشهر"
        }
      }
    ],
    viewCaseDetails: "عرض تفاصيل المشروع ←",
    
    // Events Section
    eventsTitle: "الأحداث الإبداعية القادمة",
    eventsSubtitle: "انضم إلى ورش العمل والندوات عبر الإنترنت لتعزيز مهاراتك في العمل الحر",
    events: [
      {
        title: "ندوة مراجعة المحفظة",
        date: "10 نوفمبر 2025",
        location: "عبر الإنترنت",
        category: "المحفظة"
      },
      {
        title: "معسكر تدريبي لأعمال العمل الحر",
        date: "2 ديسمبر 2025",
        location: "عبر الإنترنت",
        category: "الأعمال"
      },
      {
        title: "اتجاهات التصميم 2026",
        date: "15 يناير 2026",
        location: "نيويورك",
        category: "التصميم"
      }
    ],
    registerNow: "سجل الآن",
    
    // Blog Content
    caseEvaluationTitle: "اكتشاف المشروع: بناء أساس قوي",
    caseEvaluationText1: "يبدأ كل مشروع عمل حر ناجح بفهم واضح لأهداف العميل ومتطلباته. أجري جلسات اكتشاف شاملة لتحديد الفرص والتحديات.",
    caseEvaluationText2: "تتضمن هذه المرحلة البحث والعصف الذهني والتخطيط لضمان توافق المشروع مع رؤيتك وأهدافك.",
    
    legalStrategyTitle: "الإستراتيجية الإبداعية: رسم طريقك إلى النجاح",
    legalStrategyText1: "بوجود أساس متين، أطور إستراتيجية إبداعية مصممة خصيصًا لعلامتك التجارية وجمهورك. يتضمن ذلك مفاهيم التصميم والتخطيط الفني وحلقات التغذية الراجعة لتحقيق نتائج مثالية.",
    legalStrategyText2: "يعد التواصل الشفاف والتعاون أمرًا أساسيًا طوال هذه العملية، مما يضمن أن مدخلاتك تشكل النتيجة النهائية.",
    
    caseResolutionTitle: "تسليم المشروع: تحقيق نتائج مؤثرة",
    caseResolutionText1: "تركز المرحلة الأخيرة على تسليم المنتج النهائي وضمان تلبية توقعاتك. أقدم الدعم للإطلاق والتنفيذ والتحديثات المستقبلية.",
    caseResolutionText2: "بعد التسليم، أراجع نتائج المشروع وأجمع التعليقات لتحسين العمل المستقبلي ورضا العملاء.",
    
    // CTA Section
    ctaTitle: "مستعد لنمو محفظتك؟",
    ctaText: "دعنا نعمل معًا لإنشاء مشاريع مذهلة ورفع مستوى عملك الحر.",
    ctaButton: "ابدأ مشروعك"
  },
  he: {
    // Hero Section
    heroTitle: "תובנות והשראה ליוצרים",
    heroSubtitle: "גלה טיפים, סיפורים ומשאבים שיעזרו לך לפתח את העסק העצמאי והתיק העבודות היצירתי שלך.",
    
    // Articles Section
    featuredArticlesTitle: "מאמרי תיק עבודות נבחרים",
    articlesData: [
      {
        title: "כיצד לבנות אתר תיק עבודות בולט",
        description: "גלה את האלמנטים החיוניים וטיפים לעיצוב ליצירת תיק עבודות שיבלוט."
      },
      {
        title: "הצלחה כעצמאי: מציאת הנישה שלך",
        description: "למד כיצד לזהות את נקודות החוזק שלך ולחפוש נישה רווחית בשוק העצמאים."
      },
      {
        title: "תקשורת עם לקוחות: מפתחות למערכות יחסים ארוכות טווח",
        description: "שלט באמנות התקשורת הברורה והמקצועית כדי לשמור על לקוחות חוזרים."
      }
    ],
    readMore: "קרא עוד ←",
    
    // Case Studies Section
    caseStudiesTitle: "פרויקטים עצמאיים אחרונים",
    caseStudies: [
      {
        title: "השקת פלטפורמת מסחר אלקטרוני",
        date: "אוקטובר 2025",
        category: "פיתוח אתרים",
        description: "עיצוב ופיתוח אתר מסחר אלקטרוני מודרני עבור מותג אופנה צומח, שהגביר מכירות מקוונות ב-40%.",
        stats: {
          "לקוח": "Fashionista Co.",
          "ערך": "$120K",
          "משך": "3 חודשים"
        }
      },
      {
        title: "רענון זהות מותג",
        date: "ספטמבר 2025",
        category: "אסטרטגיית מותג",
        description: "עיצוב מחדש של הזהות החזותית והמסרים עבור סטארט-אפ טכנולוגי, שהביא להגברת הזיהוי והמעורבות במותג.",
        stats: {
          "לקוח": "TechNova",
          "השפעה": "+60% מעורבות",
          "משך": "2 חודשים"
        }
      },
      {
        title: "UI/UX עבור אפליקציית בנק למובייל",
        date: "אוגוסט 2025",
        category: "עיצוב UI/UX",
        description: "יצירת זרימות משתמש וממשקים אינטואיטיביים עבור אפליקציית בנק למובייל, שהשפרו שביעות רצון המשתמשים ושימורם.",
        stats: {
          "לקוח": "Bankly",
          "שימור": "+25%",
          "משך": "4 חודשים"
        }
      }
    ],
    viewCaseDetails: "הצג פרטי פרויקט ←",
    
    // Events Section
    eventsTitle: "אירועים יצירתיים קרובים",
    eventsSubtitle: "הצטרף לסדנאות והרצאות מקוונות כדי לשפר את כישורי העצמאי שלך",
    events: [
      {
        title: "וובינר סקירת תיק עבודות",
        date: "10 בנובמבר 2025",
        location: "מקוון",
        category: "תיק עבודות"
      },
      {
        title: "מחנה אימונים לעסקים עצמאיים",
        date: "2 בדצמבר 2025",
        location: "מקוון",
        category: "עסקים"
      },
      {
        title: "מגמות עיצוב 2026",
        date: "15 בינואר 2026",
        location: "ניו יורק",
        category: "עיצוב"
      }
    ],
    registerNow: "הירשם עכשיו",
    
    // Blog Content
    caseEvaluationTitle: "גילוי פרויקט: בניית בסיס חזק",
    caseEvaluationText1: "כל פרויקט עצמאי מוצלח מתחיל בהבנה ברורה של מטרות הלקוח והדרישות. אני מבצע מפגשי גילוי מעמיקים לזיהוי הזדמנויות ואתגרים.",
    caseEvaluationText2: "שלב זה כולל מחקר, סיעור מוחות ותכנון כדי להבטיח שהפרויקט מתיישר עם החזון והיעדים שלך.",
    
    legalStrategyTitle: "אסטרטגיה יצירתית: מיפוי הדרך שלך להצלחה",
    legalStrategyText1: "עם בסיס איתן, אני מפתח אסטרטגיה יצירתית המותאמת למותג ולקהל שלך. זה כולל קונספטים עיצוביים, תכנון טכני ולולאות משוב לתוצאות מיטביות.",
    legalStrategyText2: "תקשורת שקופה ושיתוף פעולה הם מפתח לאורך כל התהליך, ומבטיחים שהתרומה שלך מעצבת את התוצאה הסופית.",
    
    caseResolutionTitle: "מסירת פרויקט: השגת תוצאות משפיעות",
    caseResolutionText1: "השלב האחרון מתמקד במסירת המוצר המוגמר והבטחה שהוא עומד בציפיות שלך. אני מספק תמיכה להשקה, יישום ועדכונים עתידיים.",
    caseResolutionText2: "לאחר המסירה, אני סוקר את תוצאות הפרויקט ואוסף משוב כדי לשפר עבודה עתידית ושביעות רצון הלקוחות.",
    
    // CTA Section
    ctaTitle: "מוכן לצמוח עם תיק העבודות שלך?",
    ctaText: "בוא נעבוד יחד כדי ליצור פרויקטים מדהימים ולשדרג את העסק העצמאי שלך.",
    ctaButton: "התחל פרויקט"
  }
};

const toolboxTranslations = {
  en: {
    sectionTitle: "Creative Toolbox & Productivity Stack",
    categories: [
      {
        title: "Productivity Tools",
        description: "I use these tools to manage projects, collaborate with clients, and keep my workflow organized and efficient.",
        tools: ["Notion", "Trello", "Slack", "Google Workspace"]
      },
      {
        title: "Design & Development Utilities",
        description: "My favorite utilities for speeding up design, coding, and deployment—helping me deliver quality work faster.",
        tools: ["Figma Plugins", "VS Code Extensions", "GitHub Actions", "Chrome DevTools"]
      },
      {
        title: "Learning & Inspiration",
        description: "Continuous learning is key—here are my go-to resources for staying sharp and inspired.",
        tools: ["YouTube Channels", "Online Courses", "Podcasts", "Design Blogs"]
      }
    ]
  },
  ar: {
    sectionTitle: "صندوق الأدوات الإبداعي وحزمة الإنتاجية",
    categories: [
      {
        title: "أدوات الإنتاجية",
        description: "أستخدم هذه الأدوات لإدارة المشاريع والتعاون مع العملاء وتنظيم سير العمل بكفاءة.",
        tools: ["نوشن", "تريلو", "سلاك", "جوجل ورك سبيس"]
      },
      {
        title: "أدوات التصميم والتطوير",
        description: "أفضل الأدوات لتسريع التصميم والبرمجة والنشر—لأعمال عالية الجودة بسرعة.",
        tools: ["إضافات فيجما", "إضافات VS Code", "إجراءات GitHub", "أدوات مطوري كروم"]
      },
      {
        title: "التعلم والإلهام",
        description: "التعلم المستمر هو الأساس—هذه مواردي للبقاء مبدعًا ومطلعًا.",
        tools: ["قنوات يوتيوب", "دورات عبر الإنترنت", "بودكاست", "مدونات التصميم"]
      }
    ]
  },
  he: {
    sectionTitle: "ארגז כלים יצירתי וסטאק פרודוקטיביות",
    categories: [
      {
        title: "כלי פרודוקטיביות",
        description: "אני משתמש בכלים אלו לניהול פרויקטים, שיתוף פעולה עם לקוחות וארגון יעיל של העבודה.",
        tools: ["Notion", "Trello", "Slack", "Google Workspace"]
      },
      {
        title: "כלי עיצוב ופיתוח",
        description: "הכלים המועדפים שלי להאצת עיצוב, קידוד והפצה—לעבודה איכותית ומהירה.",
        tools: ["תוספי Figma", "הרחבות VS Code", "GitHub Actions", "כלי פיתוח כרום"]
      },
      {
        title: "למידה והשראה",
        description: "למידה מתמשכת היא המפתח—אלו המשאבים שלי להישאר חד ומעורר השראה.",
        tools: ["ערוצי יוטיוב", "קורסים אונליין", "פודקאסטים", "בלוגי עיצוב"]
      }
    ]
  }
};

const Blog = () => {
  // State for dark mode toggle
  const [darkMode, setDarkMode] = useState(false);
  
  // State for active carousel item
  const [activeCase, setActiveCase] = useState(0);
  
  // State for active timeline step
  const [activeStep, setActiveStep] = useState(0);

  // Language state
  const [language, setLanguage] = useState('en');

  // Get current translations
  const t = translations[language];

  // Sample data for the blog (using translations)
  const articlesData = [
    {
      id: 1,
      title: t.articlesData[0].title,
      description: t.articlesData[0].description,
      image: image3,
      path: "/article/ip-rights"
    },
    {
      id: 2,
      title: t.articlesData[1].title,
      description: t.articlesData[1].description,
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      path: "/article/compliance"
    },
    {
      id: 3,
      title: t.articlesData[2].title,
      description: t.articlesData[2].description,
      image: image4,
      path: "/article/supreme-court"
    }
  ];

  // Case studies data (using translations)
  const caseStudies = [
    {
      id: 1,
      title: t.caseStudies[0].title,
      date: t.caseStudies[0].date,
      category: t.caseStudies[0].category,
      description: t.caseStudies[0].description,
      image: image1,
      stats: t.caseStudies[0].stats,
    },
    {
      id: 2,
      title: t.caseStudies[1].title,
      date: t.caseStudies[1].date,
      category: t.caseStudies[1].category,
      description: t.caseStudies[1].description,
      image: image2,
      stats: t.caseStudies[1].stats,
    },
    {
      id: 3,
      title: t.caseStudies[2].title,
      date: t.caseStudies[2].date,
      category: t.caseStudies[2].category,
      description: t.caseStudies[2].description,
      image: image3,
      stats: t.caseStudies[2].stats,
    }
  ];

  // Upcoming events data (using translations)
  const upcomingEvents = [
    {
      id: 1,
      title: t.events[0].title,
      date: t.events[0].date,
      location: t.events[0].location,
      image: ser3,
      category: t.events[0].category
    },
    {
      id: 2,
      title: t.events[1].title,
      date: t.events[1].date,
      location: t.events[1].location,
      image: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      category: t.events[1].category
    },
    {
      id: 3,
      title: t.events[2].title,
      date: t.events[2].date,
      location: t.events[2].location,
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      category: t.events[2].category
    }
  ];

  // Language change listener
  useEffect(() => {
    // Get language from localStorage on component mount
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);

    // Listen for language changes from header
    const handleLanguageChange = (event) => {
      setLanguage(event.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange);
    };
  }, []);

  // Set up carousel auto-rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCase((prev) => (prev + 1) % caseStudies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [caseStudies.length]);

  const handleDotClick = (index) => {
    setActiveCase(index);
  };

  const navigate = useNavigate();

  // Navigation handler
  const handleNavigation = (path) => {
    // Map article paths to Blog1, Blog2, Blog3
    if (path === "/article/ip-rights") {
      navigate("/blog1");
    } else if (path === "/article/compliance") {
      navigate("/blog2");
    } else if (path === "/article/supreme-court") {
      navigate("/blog3");
    } else {
      navigate(path);
    }
  };

  const toolbox = toolboxTranslations[language];

  return (
    <div className="w-full min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative w-screen h-screen m-0 p-0 overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src={video}
          autoPlay
          loop
          muted
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-blue-900/40 z-10"></div>
        
        {/* Animated Background Elements */}
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl z-5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl z-5"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Content */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl"
          >
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight"
            >
              {t.heroTitle}
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              {t.heroSubtitle}
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex gap-4 justify-center flex-wrap"
            >
             
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <motion.div 
              className="w-1 h-3 bg-white rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Articles Section */}
      <section id="articles" className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-4xl lg:text-5xl font-bold text-center mb-4 text-black dark:text-white"
          >
            {t.featuredArticlesTitle}
          </motion.h2>
          <motion.div 
            variants={fadeInUp}
            className="w-24 h-1 bg-blue-600 mx-auto mb-12 rounded-full"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articlesData.map((article, index) => (
              <motion.div
                key={article.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                whileHover="hover"
                custom={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 group"
              >
                <div className="relative overflow-hidden">
                  <motion.img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-black dark:text-white group-hover:text-blue-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {article.description}
                  </p>
                  <motion.button 
                    whileHover={{ x: 5 }}
                    className="text-blue-600 hover:text-blue-800 font-semibold flex items-center group"
                    onClick={() => handleNavigation(article.path)}
                  >
                    {t.readMore}
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="ml-1"
                    >
                      →
                    </motion.span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Case Studies Carousel */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl lg:text-5xl font-bold text-center mb-4 text-black dark:text-white"
            >
              {t.caseStudiesTitle}
            </motion.h2>
            <motion.div 
              variants={fadeInUp}
              className="w-24 h-1 bg-blue-600 mx-auto mb-12 rounded-full"
            />
            
            <div className="relative overflow-hidden rounded-2xl shadow-2xl min-h-[500px] bg-white dark:bg-gray-800">
              {caseStudies.map((caseStudy, index) => (
                <motion.div
                  key={caseStudy.id}
                  className={`absolute top-0 left-0 w-full h-full flex flex-col lg:flex-row items-stretch transition-all duration-700 ${
                    index === activeCase ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                  initial={false}
                  animate={{
                    x: index === activeCase ? 0 : index > activeCase ? 100 : -100,
                  }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                >
                  {/* Image Section */}
                  <div className="lg:w-1/2 flex-shrink-0 relative">
                    <motion.img
                      src={caseStudy.image}
                      alt={caseStudy.title}
                      className="w-full h-64 lg:h-full object-cover rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none"
                      whileInView={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent rounded-t-2xl lg:rounded-l-2xl" />
                  </div>
                  
                  {/* Content Section */}
                  <div className="lg:w-1/2 bg-white dark:bg-gray-800 flex flex-col justify-center p-8 lg:p-12 rounded-b-2xl lg:rounded-r-2xl lg:rounded-bl-none">
                    <div className="flex items-center mb-6">
                      <span className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-full">
                        {caseStudy.category}
                      </span>
                      <span className="text-gray-500 text-sm ml-4 dark:text-gray-300">{caseStudy.date}</span>
                    </div>
                    
                    <motion.h3 
                      className="text-3xl font-bold mb-4 text-black dark:text-white"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      {caseStudy.title}
                    </motion.h3>
                    
                    <motion.p 
                      className="text-gray-700 dark:text-gray-300 mb-8 text-lg leading-relaxed"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {caseStudy.description}
                    </motion.p>
                    
                    <motion.div 
                      className="grid grid-cols-3 gap-6 mb-8"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      {Object.entries(caseStudy.stats).map(([key, value]) => (
                        <div key={key} className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                          <div className="text-blue-600 dark:text-blue-400 font-bold text-xl mb-1">{value}</div>
                          <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">{key}</div>
                        </div>
                      ))}
                    </motion.div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold w-fit"
                    >
                      {t.viewCaseDetails}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
              
              {/* Carousel Dots */}
              <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3 z-20">
                {caseStudies.map((_, index) => (
                  <motion.button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeCase ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-blue-400'
                    }`}
                    onClick={() => handleDotClick(index)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20 bg-white dark:bg-black px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl lg:text-5xl font-bold text-center mb-4 text-black dark:text-white"
            >
              {t.eventsTitle}
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-gray-600 dark:text-gray-300 text-center mb-12 max-w-2xl mx-auto text-lg"
            >
              {t.eventsSubtitle}
            </motion.p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover="hover"
                  custom={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 group"
                >
                  <div className="relative overflow-hidden">
                    <motion.img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <span className="absolute top-4 right-4 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-full">
                      {event.category}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-4 text-black dark:text-white group-hover:text-blue-600 transition-colors">
                      {event.title}
                    </h3>
                    <div className="space-y-3 mb-6">
                      <p className="text-gray-600 dark:text-gray-300 flex items-center">
                        <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 mr-3">
                          📅
                        </span>
                        {event.date}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 flex items-center">
                        <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 mr-3">
                          📍
                        </span>
                        {event.location}
                      </p>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300"
                      onClick={() => handleNavigation("/contact")}
                    >
                      {t.registerNow}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Content Sections */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="space-y-20"
        >
          {/* Case Evaluation */}
          <motion.div variants={fadeInUp} className="text-center">
            <motion.h2 
              className="text-4xl font-bold mb-8 text-black dark:text-white"
              whileInView={{ scale: [0.95, 1] }}
              transition={{ duration: 0.5 }}
            >
              {t.caseEvaluationTitle}
            </motion.h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                {t.caseEvaluationText1}
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                {t.caseEvaluationText2}
              </p>
            </div>
          </motion.div>

          {/* Legal Strategy */}
          <motion.div variants={fadeInUp} className="text-center">
            <motion.h2 
              className="text-4xl font-bold mb-8 text-black dark:text-white"
              whileInView={{ scale: [0.95, 1] }}
              transition={{ duration: 0.5 }}
            >
              {t.legalStrategyTitle}
            </motion.h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                {t.legalStrategyText1}
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                {t.legalStrategyText2}
              </p>
            </div>
          </motion.div>

          {/* Case Resolution */}
          <motion.div variants={fadeInUp} className="text-center">
            <motion.h2 
              className="text-4xl font-bold mb-8 text-black dark:text-white"
              whileInView={{ scale: [0.95, 1] }}
              transition={{ duration: 0.5 }}
            >
              {t.caseResolutionTitle}
            </motion.h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
              <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                {t.caseResolutionText1}
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                {t.caseResolutionText2}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Technical Expertise Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl font-bold text-center mb-4 text-black dark:text-white"
            >
              {toolbox.sectionTitle}
            </motion.h2>
            <motion.div 
              variants={fadeInUp}
              className="w-24 h-1 bg-blue-600 mx-auto mb-12 rounded-full"
            />
            
            <div className="space-y-8">
              {toolbox.categories.map((category, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
                >
                  <h3 className="text-2xl font-bold mb-4 text-black dark:text-white">{category.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">{category.description}</p>
                  <div className="flex flex-wrap gap-3">
                    {category.tools.map((tool, toolIndex) => (
                      <motion.span
                        key={tool}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: toolIndex * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full font-medium"
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Community & Collaboration Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl font-bold text-center mb-4"
            >
              Community & Collaboration
            </motion.h2>
            <motion.div 
              variants={fadeInUp}
              className="w-24 h-1 bg-white mx-auto mb-12 rounded-full"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Join Creative Communities",
                  description: "Connect with other freelancers and portfolio creators to share ideas, get feedback, and find new opportunities.",
                  items: ["Online forums and Slack groups", "Design and developer meetups", "Collaboration platforms for remote teams"]
                },
                {
                  title: "Showcase & Collaborate",
                  description: "Share your work, collaborate on projects, and build your reputation in the freelance and creative community.",
                  items: ["Portfolio showcases and online galleries", "Open-source contributions", "Peer reviews and mentorship"]
                }
              ].map((card, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
                >
                  <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                  <p className="text-blue-100 mb-6">{card.description}</p>
                  <ul className="space-y-3">
                    {card.items.map((item, itemIndex) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: itemIndex * 0.1 }}
                        className="flex items-center text-blue-100"
                      >
                        <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="bg-blue-600 rounded-2xl p-12 text-center text-white"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl font-bold mb-6"
            >
              {t.ctaTitle}
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
            >
              {t.ctaText}
            </motion.p>
            <motion.button
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-4 px-12 rounded-lg transition duration-300 text-lg"
              onClick={() => handleNavigation("/contact")}
            >
              {t.ctaButton}
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;