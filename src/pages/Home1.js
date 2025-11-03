import { motion } from "framer-motion";
import video from "../images/service-1.mp4";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import image1  from "../images/image-1.jpg";
import image2  from "../images/image2.jpg";  
import image3  from "../images/image-3.jpg";
import image4  from "../images/image4.jpg";
import image from "../images/service-image.jpg";
const servicesData = {
  en: [
    {
      icon: "💎",
      title: "UI/UX Design",
      description: "Creating intuitive and beautiful user interfaces that enhance user experience and drive engagement.",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
      path: "/ui-design"
    },
    {
      icon: "⚡",
      title: "Web Development",
      description: "Building fast, responsive, and scalable web applications using modern technologies and best practices.",
      features: ["React/Next.js", "Tailwind CSS", "Node.js", "API Integration"],
      path: "/web-design"
    },
    {
      icon: "🎯",
      title: "Brand Strategy",
      description: "Developing comprehensive brand identities that communicate your unique value proposition effectively.",
      features: ["Brand Identity", "Visual Systems", "Content Strategy", "Market Research"],
      path: "/brand-strategy"
    }
  ],
  ar: [
    {
      icon: "💎",
      title: "تصميم واجهات المستخدم وتجربة المستخدم",
      description: "إنشاء واجهات مستخدم جميلة وسهلة الاستخدام تعزز تجربة المستخدم وتزيد من التفاعل.",
      features: ["بحث المستخدم", "تصميم تخطيطي", "نمذجة أولية", "تصميم بصري"],
      path: "/ui-design"
    },
    {
      icon: "⚡",
      title: "تطوير المواقع",
      description: "بناء تطبيقات ويب سريعة ومتجاوبة وقابلة للتوسع باستخدام أحدث التقنيات وأفضل الممارسات.",
      features: ["React/Next.js", "Tailwind CSS", "Node.js", "تكامل API"],
      path: "/web-design"
    },
    {
      icon: "🎯",
      title: "استراتيجية العلامة التجارية",
      description: "تطوير هويات علامة تجارية شاملة تنقل قيمة فريدة بفعالية.",
      features: ["هوية العلامة التجارية", "أنظمة بصرية", "استراتيجية المحتوى", "بحث السوق"],
      path: "/brand-strategy"
    }
  ],
  he: [
    {
      icon: "💎",
      title: "עיצוב UI/UX",
      description: "יצירת ממשקים אינטואיטיביים ויפים שמעצימים את חוויית המשתמש ומגבירים מעורבות.",
      features: ["מחקר משתמשים", "סקיצות", "אב-טיפוס", "עיצוב חזותי"],
      path: "/ui-design"
    },
    {
      icon: "⚡",
      title: "פיתוח אתרים",
      description: "בניית אפליקציות ווב מהירות, רספונסיביות ומדרגות עם טכנולוגיות מודרניות.",
      features: ["React/Next.js", "Tailwind CSS", "Node.js", "אינטגרציית API"],
      path: "/web-design"
    },
    {
      icon: "🎯",
      title: "אסטרטגיית מותג",
      description: "פיתוח זהות מותג מקיפה שמעבירה את הערך הייחודי שלך בצורה אפקטיבית.",
      features: ["זהות מותג", "מערכות חזותיות", "אסטרטגיית תוכן", "מחקר שוק"],
      path: "/brand-strategy"
    }
  ]
};

const projectsData = {
  en: [
    {
      title: "E-commerce Platform",
      category: "Web Development",
      image: image1,
      description: "A modern e-commerce solution with seamless user experience and robust functionality.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#"
    },
    {
      title: "Mobile Banking App",
      category: "UI/UX Design",
      image: image2,
      description: "Redesigned mobile banking experience focusing on security and user convenience.",
      tags: ["Figma", "Prototyping", "User Testing", "iOS/Android"],
      link: "#"
    },
    {
      title: "SaaS Dashboard",
      category: "Product Design",
      image: image3,
      description: "Comprehensive analytics dashboard for SaaS businesses with real-time data visualization.",
      tags: ["React", "D3.js", "Tailwind", "REST API"],
      link: "#"
    },
    {
      title: "Portfolio Website",
      category: "Personal Branding",
      image: image4,
      description: "A sleek personal portfolio site to showcase skills, experience, and previous work.",
      tags: ["Next.js", "Tailwind CSS", "Vercel", "SEO"],
      link: "#"
    }
  ],
  ar: [
    {
      title: "منصة التجارة الإلكترونية",
      category: "تطوير المواقع",
      image: image1,
      description: "حل تجارة إلكترونية حديث مع تجربة مستخدم سلسة ووظائف قوية.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#"
    },
    {
      title: "تطبيق الخدمات المصرفية عبر الجوال",
      category: "تصميم واجهات المستخدم وتجربة المستخدم",
      image: image2,
      description: "تجربة مصرفية عبر الجوال معاد تصميمها تركز على الأمان وراحة المستخدم.",
      tags: ["Figma", "نمذجة أولية", "اختبار المستخدم", "iOS/Android"],
      link: "#"
    },
    {
      title: "لوحة معلومات SaaS",
      category: "تصميم المنتج",
      image: image3,
      description: "لوحة تحكم تحليلات شاملة لأعمال SaaS مع تصور بيانات في الوقت الحقيقي.",
      tags: ["React", "D3.js", "Tailwind", "REST API"],
      link: "#"
    },
    {
      title: "موقع بورتفوليو شخصي",
      category: "العلامة التجارية الشخصية",
      image: image4,
      description: "موقع بورتفوليو شخصي أنيق لعرض المهارات والخبرات والأعمال السابقة.",
      tags: ["Next.js", "Tailwind CSS", "Vercel", "SEO"],
      link: "#"
    }
  ],
  he: [
    {
      title: "פלטפורמת מסחר אלקטרוני",
      category: "פיתוח אתרים",
      image: image1,
      description: "פתרון מסחר אלקטרוני מודרני עם חוויית משתמש חלקה ופונקציונליות מתקדמת.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#"
    },
    {
      title: "אפליקציית בנקאות ניידת",
      category: "עיצוב UI/UX",
      image: image2,
      description: "חוויית בנקאות ניידת מחודשת עם דגש על אבטחה ונוחות למשתמש.",
      tags: ["Figma", "אב-טיפוס", "בדיקות משתמשים", "iOS/Android"],
      link: "#"
    },
    {
      title: "לוח מחוונים SaaS",
      category: "עיצוב מוצר",
      image: image3,
      description: "לוח מחוונים אנליטי מקיף לעסקים עם ויזואליזציה של נתונים בזמן אמת.",
      tags: ["React", "D3.js", "Tailwind", "REST API"],
      link: "#"
    },
    {
      title: "אתר פורטפוליו אישי",
      category: "מיתוג אישי",
      image: image4,
      description: "אתר פורטפוליו אישי אלגנטי להצגת כישורים, ניסיון ועבודות קודמות.",
      tags: ["Next.js", "Tailwind CSS", "Vercel", "SEO"],
      link: "#"
    }
  ]
};

const testimonialsData = {
  en: [
    {
      name: "Sarah Johnson",
      role: "CEO at TechStart",
      image: "/api/placeholder/100/100",
      content: "Working with Alex was transformative for our brand. The attention to detail and creative solutions exceeded our expectations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Product Manager at InnovateCo",
      image: "/api/placeholder/100/100",
      content: "Exceptional design thinking and technical execution. Delivered ahead of schedule with outstanding quality.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director at GrowthLab",
      image: "/api/placeholder/100/100",
      content: "The website redesign resulted in a 40% increase in user engagement. Absolutely brilliant work!",
      rating: 5
    }
  ],
  ar: [
    {
      name: "سارة جونسون",
      role: "الرئيس التنفيذي في TechStart",
      image: "/api/placeholder/100/100",
      content: "العمل مع أليكس كان تحولياً لعلامتنا التجارية. الاهتمام بالتفاصيل والحلول الإبداعية تجاوز توقعاتنا.",
      rating: 5
    },
    {
      name: "مايكل تشين",
      role: "مدير المنتج في InnovateCo",
      image: "/api/placeholder/100/100",
      content: "تفكير تصميم استثنائي وتنفيذ تقني رائع. تم التسليم قبل الموعد وبجودة ممتازة.",
      rating: 5
    },
    {
      name: "إميلي رودريغيز",
      role: "مديرة التسويق في GrowthLab",
      image: "/api/placeholder/100/100",
      content: "إعادة تصميم الموقع أدت إلى زيادة التفاعل بنسبة 40%. عمل رائع للغاية!",
      rating: 5
    }
  ],
  he: [
    {
      name: "שרה ג'ונסון",
  role: "מנכ\"לית TechStart",
      image: "/api/placeholder/100/100",
      content: "העבודה עם אלכס שינתה את המותג שלנו. תשומת הלב לפרטים והפתרונות היצירתיים היו מעל ומעבר.",
      rating: 5
    },
    {
      name: "מייקל צ'ן",
      role: "מנהל מוצר InnovateCo",
      image: "/api/placeholder/100/100",
      content: "חשיבה עיצובית יוצאת דופן וביצוע טכני מעולה. סופק לפני הזמן ובאיכות גבוהה מאוד.",
      rating: 5
    },
    {
      name: "אמילי רודריגז",
      role: "מנהלת שיווק GrowthLab",
      image: "/api/placeholder/100/100",
      content: "עיצוב האתר החדש הביא לעלייה של 40% במעורבות המשתמשים. עבודה מבריקה!",
      rating: 5
    }
  ]
};

const Home1 = ({ isDark }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  // Listen for language changes from Header
  useEffect(() => {
    const handleLanguageChange = (event) => {
      setLanguage(event.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange);
    };
  }, []);

  // Multi-language content
  const content = {
    en: {
      hero: {
        available: 'Available for new projects',
        title: 'Creative Digital Designer',
        description: 'I craft digital experiences that blend beautiful design with cutting-edge technology to help brands stand out.',
        viewWork: 'View My Work',
        talk: "Let's Talk"
      },
      servicesHeader: {
        whatIDo: 'What I Do',
        title: 'Services & Expertise',
        description: 'I offer comprehensive digital solutions to help your business thrive in the modern landscape.'
      },
      projectsHeader: {
        portfolio: 'Portfolio',
        title: 'Selected Projects',
        description: 'A collection of my recent work that showcases my design and development capabilities.',
        viewAll: 'View All Projects'
      },
      whyChoose: {
        title: 'Why Choose My Freelance Services',
        description: 'I understand that every client has unique needs and goals. I take the time to listen and deliver tailored solutions for your business, ensuring quality and satisfaction.',
        streamlined: 'Streamlined Operations',
        streamlinedDesc: 'Efficient project management and clear communication for smooth delivery.',
        training: 'Training & Development',
        trainingDesc: 'Continuous learning and skill improvement to stay ahead in the industry.',
        benefits: 'Benefits & Value',
        benefitsDesc: 'Delivering measurable results and added value for your business.'
      },
      testimonialsHeader: {
        clientLove: 'Client Love',
        title: 'What Clients Say',
        description: "Don't just take my word for it - hear from the amazing people I've worked with"
      },
      cta: {
        title: 'Ready to Discuss Your Project?',
        description: 'Schedule a free consultation to discuss your digital project needs and how we can work together.',
        contact: 'Contact Me Now'
      }
    },
    ar: {
      hero: {
        available: 'متاح لمشاريع جديدة',
        title: 'مصمم رقمي مبدع',
        description: 'أصمم تجارب رقمية تجمع بين التصميم الجميل والتكنولوجيا الحديثة لمساعدة العلامات التجارية على التميز.',
        viewWork: 'شاهد أعمالي',
        talk: 'تواصل معي'
      },
      servicesHeader: {
        whatIDo: 'ماذا أفعل',
        title: 'الخدمات والخبرة',
        description: 'أقدم حلول رقمية شاملة لمساعدة عملك على النجاح في العصر الحديث.'
      },
      projectsHeader: {
        portfolio: 'المعرض',
        title: 'مشاريع مختارة',
        description: 'مجموعة من أعمالي الأخيرة التي تعرض قدراتي في التصميم والتطوير.',
        viewAll: 'عرض جميع المشاريع'
      },
      whyChoose: {
        title: 'لماذا تختار خدماتي المستقلة',
        description: 'أفهم أن لكل عميل احتياجات وأهداف فريدة. أستمع وأقدم حلولاً مخصصة لعملك، لضمان الجودة والرضا.',
        streamlined: 'عمليات مبسطة',
        streamlinedDesc: 'إدارة مشاريع فعالة وتواصل واضح لضمان تسليم سلس.',
        training: 'التدريب والتطوير',
        trainingDesc: 'تعلم مستمر وتطوير المهارات للبقاء في المقدمة.',
        benefits: 'الفوائد والقيمة',
        benefitsDesc: 'تقديم نتائج قابلة للقياس وقيمة مضافة لعملك.'
      },
      testimonialsHeader: {
        clientLove: 'حب العملاء',
        title: 'ماذا يقول العملاء',
        description: 'لا تأخذ كلامي فقط - استمع إلى الأشخاص الرائعين الذين عملت معهم'
      },
      cta: {
        title: 'هل أنت مستعد لمناقشة مشروعك؟',
        description: 'حدد موعدًا لاستشارة مجانية لمناقشة احتياجات مشروعك الرقمي وكيف يمكننا العمل معًا.',
        contact: 'اتصل بي الآن'
      }
    },
    he: {
      hero: {
        available: 'זמין לפרויקטים חדשים',
        title: 'מעצב דיגיטלי יצירתי',
        description: 'אני יוצר חוויות דיגיטליות שמשלבות עיצוב יפה עם טכנולוגיה מתקדמת כדי לעזור למותגים לבלוט.',
        viewWork: 'צפה בעבודות שלי',
        talk: 'בוא נדבר'
      },
      servicesHeader: {
        whatIDo: 'מה אני עושה',
        title: 'שירותים ומומחיות',
        description: 'אני מציע פתרונות דיגיטליים מקיפים שיעזרו לעסק שלך להצליח בעולם המודרני.'
      },
      projectsHeader: {
        portfolio: 'פורטפוליו',
        title: 'פרויקטים נבחרים',
        description: 'אוסף מהעבודות האחרונות שלי שמציגות את יכולותיי בעיצוב ופיתוח.',
        viewAll: 'צפה בכל הפרויקטים'
      },
      whyChoose: {
        title: 'למה לבחור בשירותי הפרילנס שלי',
        description: 'אני מבין שלכל לקוח יש צרכים ומטרות ייחודיים. אני מקשיב ומספק פתרונות מותאמים אישית לעסק שלך, תוך הבטחת איכות ושביעות רצון.',
        streamlined: 'תהליכים יעילים',
        streamlinedDesc: 'ניהול פרויקטים יעיל ותקשורת ברורה להבטחת תוצאה חלקה.',
        training: 'הדרכה ופיתוח',
        trainingDesc: 'למידה מתמדת ושיפור מיומנויות כדי להישאר מוביל בתחום.',
        benefits: 'יתרונות וערך',
        benefitsDesc: 'הבאת תוצאות מדידות וערך מוסף לעסק שלך.'
      },
      testimonialsHeader: {
        clientLove: 'אהבת לקוחות',
        title: 'מה הלקוחות אומרים',
        description: 'אל תקח רק את המילה שלי - תשמע מהאנשים הנהדרים שעבדתי איתם'
      },
      cta: {
        title: 'מוכן לדבר על הפרויקט שלך?',
        description: 'קבע פגישת ייעוץ חינם כדי לדון בצרכים הדיגיטליים שלך ואיך נוכל לעבוד יחד.',
        contact: 'צור קשר עכשיו'
      }
    }
  };

  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-white dark:bg-black" dir={language === 'ar' || language === 'he' ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="min-h-screen bg-black relative overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-70"
          src={video}
          autoPlay
          loop
          muted
        />
        
        {/* Background overlay */}
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-white">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                  <span className="text-sm">{content[language].hero.available}</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                {content[language].hero.title}
              </h1>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                {content[language].hero.description}
              </p>

              <div className="flex flex-wrap gap-4">
                
                
                <button className="px-8 py-4 border border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm" onClick={() => navigate("/contact") }>
                  {content[language].hero.talk}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-semibold tracking-wide uppercase">
              {content[language].servicesHeader.whatIDo}
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mt-4 mb-6">
              {content[language].servicesHeader.title}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              {content[language].servicesHeader.description}
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData[language].map((service, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
              >
                <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-black dark:text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300 flex items-center group-hover:translate-x-2 transition-transform" onClick={() => navigate(service.path)} >
                    {language === 'en' ? 'Learn more' : language === 'ar' ? 'اعرف المزيد' : 'למידע נוסף'}
                    <span className="ml-2">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16">
            <div className="max-w-2xl">
              <span className="text-blue-400 font-semibold tracking-wide uppercase">
                {content[language].projectsHeader.portfolio}
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6">
                {content[language].projectsHeader.title}
              </h2>
              <p className="text-xl text-gray-300">
                {content[language].projectsHeader.description}
              </p>
            </div>

            <button className="mt-8 lg:mt-0 px-6 py-3 border border-blue-400 text-blue-400 rounded-full hover:bg-blue-400 hover:text-black transition-all duration-300">
              {content[language].projectsHeader.viewAll}
            </button>
          </div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectsData[language].map((project, index) => (
              <div
                key={index}
                className="group bg-gray-800 rounded-2xl overflow-hidden hover:bg-gray-700 transition-all duration-500"
              >
                <div className="relative overflow-hidden">
                  {/* Project image */}
                  <div className="h-64 bg-gray-700 relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-500 group-hover:scale-105 rounded-2xl"
                    />
                    <div className="absolute inset-0 bg-gray-600/50 group-hover:bg-gray-500/30 transition-all duration-500 z-20"></div>
                  </div>
                  {/* Overlay content */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="px-6 py-3 bg-white text-black rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {language === 'en' ? 'View Case Study' : language === 'ar' ? 'عرض دراسة الحالة' : 'צפה במקרה בוחן'}
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-blue-400 text-sm font-semibold">
                      {project.category}
                    </span>
                    <span className="text-gray-400 text-sm">0{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 w-full flex justify-center mb-8 md:mb-0">
            <img
              src={image}
              alt="Professional at work"
              className="rounded-2xl shadow-lg w-96 h-80 object-cover"
            />
          </div>
          <div className="md:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4 text-center md:text-left">Why Choose My Freelance Services</h2>
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4 text-center md:text-left">{content[language].whyChoose.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-center md:text-left">
              {content[language].whyChoose.description}
            </p>
            <div className="space-y-6">
              <div className="flex items-start bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-800 rounded-full mr-4 text-2xl">⚡</div>
                <div>
                  <h3 className="font-bold text-lg text-blue-700 dark:text-blue-300 mb-1">Streamlined Operations</h3>
                  <h3 className="font-bold text-lg text-blue-700 dark:text-blue-300 mb-1">{content[language].whyChoose.streamlined}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{content[language].whyChoose.streamlinedDesc}</p>
                </div>
              </div>
              <div className="flex items-start bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-800 rounded-full mr-4 text-2xl">🎓</div>
                <div>
                  <h3 className="font-bold text-lg text-blue-700 dark:text-blue-300 mb-1">Training & Development</h3>
                  <h3 className="font-bold text-lg text-blue-700 dark:text-blue-300 mb-1">{content[language].whyChoose.training}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{content[language].whyChoose.trainingDesc}</p>
                </div>
              </div>
              <div className="flex items-start bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-800 rounded-full mr-4 text-2xl">💼</div>
                <div>
                  <h3 className="font-bold text-lg text-blue-700 dark:text-blue-300 mb-1">Benefits & Value</h3>
                  <h3 className="font-bold text-lg text-blue-700 dark:text-blue-300 mb-1">{content[language].whyChoose.benefits}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{content[language].whyChoose.benefitsDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-semibold tracking-wide uppercase">
              {content[language].testimonialsHeader.clientLove}
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6">
              {content[language].testimonialsHeader.title}
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {content[language].testimonialsHeader.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonialsData[language].map((testimonial, index) => (
              <div
                key={index}
                className="group relative"
              >
                {/* Card */}
                <div className="bg-gray-800 rounded-2xl p-8 relative z-10 h-full border border-gray-700 group-hover:border-blue-500 transition-all duration-500">
                  {/* Quote icon */}
                  <div className="text-6xl text-blue-500/20 absolute top-4 right-6">"</div>
                  
                  {/* Rating */}
                  <div className="flex mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-blue-400 text-lg">★</span>
                    ))}
                  </div>
                  
                  {/* Content */}
                  <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-20">
                    "{testimonial.content}"
                  </p>
                  
                  {/* Client info */}
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Client logos */}
          <div className="mt-16 pt-12 border-t border-gray-700">
            <p className="text-center text-gray-400 mb-8">Trusted by innovative companies</p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
              {["TechStart", "InnovateCo", "GrowthLab", "NextGen", "FutureSoft"].map((company, index) => (
                <div
                  key={index}
                  className="text-gray-400 font-semibold text-lg hover:text-white transition-colors duration-300"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-6">
            {content[language].cta.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            {content[language].cta.description}
          </p>
          <button
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg"
            onClick={() => navigate("/contact")}
          >
            {content[language].cta.contact}
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home1;