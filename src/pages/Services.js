import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import servicesVideo from "../images/service-4.mp4"; // Replace with your actual video file path
import { useNavigate } from "react-router-dom";
import ser1 from '../images/ser1.jpg';
import ser2 from '../images/ser2.jpg';
import ser3 from '../images/ser3.jpg';
import ser4 from '../images/ser4.jpg';
import ser5 from '../images/ser5.jpg';

// Multi-language translations object
const translations = {
  en: {
    heroTitle: "AI Tools Services",
    heroDesc: "Unlock the power of AI with our suite of innovative services.",
    services: [
      {
        title: "Web Design & Development",
        icon: "💻",
        image: ser1,
        description: "Custom websites and web apps built for performance, scalability, and beautiful user experience.",
        path: "/web-design"
      },
      {
        title: "UI/UX Design",
        icon: "🎨",
        image: ser1,
        description: "Intuitive, engaging interfaces and user flows that delight and convert.",
        path: "/ui-ux-design"
      },
      {
        title: "Brand Strategy",
        icon: "🚀",
        image: ser3,
        description: "Building memorable brands with strong visual identity and messaging.",
        path: "/brand-strategy"
      },
      {
        title: "E-Commerce Solutions",
        icon: "🛒",
        image: ser2,
        description: "Online stores with seamless shopping experiences and secure payment integration.",
        path: "/ecommerce"
      },
      {
        title: "Content Creation",
        icon: "✍️",
        image: ser4,
        description: "Copywriting, blogging, and digital content to engage your audience and boost SEO.",
        path: "/content-creation"
      },
      {
        title: "SEO & Digital Marketing",
        icon: "📈",
        image: ser5,
        description: "Strategies to grow your online presence and reach the right customers.",
        path: "/seo-marketing"
      }
    ],
    differentiators: [
      { title: 'Personalized Attention', desc: 'Boutique service with direct communication and tailored solutions for every client.', id: 1 },
      { title: 'Creative & Technical Expertise', desc: 'Combining design thinking with technical know-how for standout results.', id: 2 },
      { title: 'Results-Driven Approach', desc: 'Focused on delivering measurable impact and long-term value for your brand.', id: 3 }
    ],
    faqs: [
      {
        question: "How do I know if I have a valid legal case?",
        answer: "The best way to determine if you have a valid case is to schedule a consultation. We offer initial case evaluations where we'll review the specifics of your situation and provide honest feedback about your legal options at no obligation.",
        id: 1
      },
      {
        question: "What are your billing arrangements?",
        answer: "We offer flexible billing options tailored to your case, including hourly rates, flat fees for certain services, and contingency fees for appropriate cases (where we only get paid if you win). During our consultation, we'll clearly explain all potential costs.",
        id: 2
      },
      {
        question: "How long will my case take to resolve?",
        answer: "Case duration varies significantly based on complexity, the court's schedule, and whether settlement is possible. Simple matters may resolve in weeks, while complex litigation can take years. We'll provide a realistic timeline assessment after reviewing your case.",
        id: 3
      },
      {
        question: "Will my case go to trial?",
        answer: "Most civil cases settle before trial, but we prepare every case as if it will go to trial. This approach strengthens our negotiating position and ensures we're fully prepared if settlement isn't possible. We'll discuss the likelihood of trial specific to your case.",
        id: 4
      },
      {
        question: "How often will I receive updates about my case?",
        answer: "We pride ourselves on communication. You'll receive regular updates at significant milestones, and our team is always accessible to answer questions. We also provide client portal access where you can view case progress 24/7.",
        id: 5
      }
    ],
    recognitions: [
      {
        id: 1,
        title: "Best Law Firm 2023",
        issuer: "National Legal Review",
        icon: "🏆",
        description: "Recognized for excellence in client service and case outcomes"
      },
      {
        id: 2,
        title: "Top 100 Trial Lawyers",
        issuer: "American Trial Lawyers Association",
        icon: "⭐",
        description: "Multiple attorneys named to this prestigious list"
      },
      {
        id: 3,
        title: "AV Preeminent Rating",
        issuer: "Martindale-Hubbell",
        icon: "📊",
        description: "Highest possible rating for legal ability and ethical standards"
      },
      {
        id: 4,
        title: "Super Lawyers",
        issuer: "Thomson Reuters",
        icon: "🔝",
        description: "Selected through peer recognition and professional achievement"
      }
    ],
    affiliations: [
      { name: "American Bar Association", logo: "⚖️", id: 1 },
      { name: "State Bar Association", logo: "📝", id: 2 },
      { name: "National Trial Lawyers", logo: "👨‍⚖️", id: 3 },
      { name: "Legal Ethics Council", logo: "📘", id: 4 },
    ],
    tiers: [
      {
        name: "Starter",
        description: "Perfect for small projects and MVPs",
        price: "$2,500",
        duration: "2-3 weeks",
        icon: "🚀",
        popular: false,
        features: [
          "Single-page application",
          "Responsive design",
          "Basic SEO optimization",
          "Contact form integration",
          "1 round of revisions",
          "2-week support"
        ]
      },
      {
        name: "Professional",
        description: "Ideal for growing businesses",
        price: "$5,500",
        duration: "4-6 weeks",
        icon: "⭐",
        popular: true,
        features: [
          "Multi-page website",
          "Custom UI/UX design",
          "Advanced SEO setup",
          "CMS integration",
          "3 rounds of revisions",
          "1-month support",
          "Analytics setup",
          "Performance optimization"
        ]
      },
      {
        name: "Enterprise",
        description: "Complete digital solutions",
        price: "$9,500+",
        duration: "8+ weeks",
        icon: "🏢",
        popular: false,
        features: [
          "Full-stack application",
          "Custom functionality",
          "E-commerce integration",
          "API development",
          "Unlimited revisions",
          "3-month support",
          "Priority development",
          "Dedicated project manager"
        ]
      }
    ],
    phases: [
      {
        phase: "Kickoff & Planning",
        icon: "🎯",
        description: "Comprehensive project discovery and strategy session",
        deliverables: ["Project roadmap", "Technical specifications", "Timeline agreement"]
      },
      {
        phase: "Design & Development",
        icon: "⚡",
        description: "Agile development with regular progress updates",
        deliverables: ["Weekly demos", "Design mockups", "Development milestones"]
      },
      {
        phase: "Testing & Quality",
        icon: "🔍",
        description: "Rigorous testing and quality assurance process",
        deliverables: ["User testing", "Performance audit", "Security review"]
      },
      {
        phase: "Launch & Handover",
        icon: "🚀",
        description: "Smooth deployment and comprehensive project handover",
        deliverables: ["Final deployment", "Documentation", "Training session"]
      }
    ],
    supportPackages: [
      {
        name: "Basic Care",
        price: "$150/month",
        icon: "🛡️",
        features: [
          "Security updates",
          "Bug fixes",
          "Basic maintenance",
          "Email support",
          "48h response time"
        ]
      },
      {
        name: "Growth Plan",
        price: "$350/month",
        icon: "📈",
        features: [
          "Everything in Basic",
          "Performance optimization",
          "Content updates",
          "SEO monitoring",
          "24h response time",
          "Monthly reports"
        ]
      },
      {
        name: "Enterprise Care",
        price: "$650/month",
        icon: "🏢",
        features: [
          "Everything in Growth",
          "Priority support",
          "Advanced analytics",
          "Strategic consultations",
          "4h emergency response",
          "Custom development hours"
        ]
      }
    ],
    successStory: {
      title: "Securing a Landmark Intellectual Property Victory",
      description: "How we defended a tech startup against a patent infringement claim from a industry giant, securing not just a dismissal but also a favorable licensing agreement for our client.",
      challenges: [
        "Multi-million dollar claim with potential to bankrupt the client",
        "Innovative prior art research and strategic negotiation",
        "Claim dismissed + lucrative licensing agreement for our client"
      ],
      testimonial: {
        quote: "Liberty Legal Partners turned a potential disaster into a major win for our company. Their expertise and dedication made all the difference.",
        author: "Tech Startup CEO"
      }
    }
  },
  ar: {
    heroTitle: "خدمات أدوات الذكاء الاصطناعي",
    heroDesc: "اكتشف قوة الذكاء الاصطناعي مع مجموعتنا من الخدمات المبتكرة.",
    services: [
      { title: "تصميم وتطوير المواقع", icon: "💻", image: ser1, description: "مواقع وتطبيقات مخصصة للأداء وتجربة المستخدم الجميلة.", path: "/web-design" },
      { title: "تصميم واجهات المستخدم", icon: "🎨", image: ser1, description: "واجهات وتدفقات مستخدم جذابة وسهلة الاستخدام.", path: "/ui-ux-design" },
      { title: "استراتيجية العلامة التجارية", icon: "🚀", image: ser3, description: "بناء علامات تجارية قوية بهوية بصرية ورسائل مميزة.", path: "/brand-strategy" },
      { title: "حلول التجارة الإلكترونية", icon: "🛒", image: ser2, description: "متاجر إلكترونية بتجربة تسوق سلسة ودمج دفع آمن.", path: "/ecommerce" },
      { title: "إنشاء المحتوى", icon: "✍️", image: ser4, description: "كتابة وتدوين ومحتوى رقمي لجذب الجمهور وتعزيز السيو.", path: "/content-creation" },
      { title: "تحسين محركات البحث والتسويق الرقمي", icon: "📈", image: ser5, description: "استراتيجيات لزيادة الظهور والوصول للعملاء المناسبين.", path: "/seo-marketing" }
    ],
    differentiators: [
      { title: "اهتمام شخصي", desc: "خدمة بوتيكية مع تواصل مباشر وحلول مخصصة لكل عميل.", id: 1 },
      { title: "خبرة إبداعية وتقنية", desc: "دمج التفكير التصميمي مع المعرفة التقنية لتحقيق نتائج مميزة.", id: 2 },
      { title: "نهج قائم على النتائج", desc: "التركيز على تحقيق تأثير ملموس وقيمة طويلة الأمد لعلامتك التجارية.", id: 3 }
    ],
    faqs: [
      { question: "كيف أعرف إذا كان لدي قضية قانونية صالحة؟", answer: "أفضل طريقة هي تحديد موعد استشارة حيث نقيم حالتك ونقدم لك رأيًا صادقًا حول الخيارات القانونية المتاحة.", id: 1 },
      { question: "ما هي ترتيبات الفوترة؟", answer: "نقدم خيارات فوترة مرنة حسب حالتك، بما في ذلك أسعار الساعة والرسوم الثابتة والرسوم المشروطة.", id: 2 },
      { question: "كم يستغرق حل قضيتي؟", answer: "مدة القضية تعتمد على التعقيد وجدول المحكمة وإمكانية التسوية. سنقدم لك تقديرًا واقعيًا بعد مراجعة حالتك.", id: 3 },
      { question: "هل ستذهب قضيتي إلى المحكمة؟", answer: "معظم القضايا المدنية تُسوى قبل المحكمة، لكننا نستعد لكل قضية وكأنها ستذهب للمحكمة.", id: 4 },
      { question: "كم مرة سأحصل على تحديثات؟", answer: "ستتلقى تحديثات منتظمة عند كل مرحلة مهمة، وفريقنا متاح دائمًا للإجابة على أسئلتك.", id: 5 }
    ],
    recognitions: [
      { id: 1, title: "أفضل مكتب محاماة 2023", issuer: "المراجعة القانونية الوطنية", icon: "🏆", description: "تم الاعتراف بنا للتميز في خدمة العملاء ونتائج القضايا" },
      { id: 2, title: "أفضل 100 محامٍ للمحاكمات", issuer: "جمعية المحامين الأمريكيين للمحاكمات", icon: "⭐", description: "تم اختيار عدة محامين لدينا لهذه القائمة المرموقة" },
      { id: 3, title: "تقييم AV الممتاز", issuer: "Martindale-Hubbell", icon: "📊", description: "أعلى تقييم ممكن للقدرة القانونية والمعايير الأخلاقية" },
      { id: 4, title: "محامون متميزون", issuer: "Thomson Reuters", icon: "🔝", description: "تم اختيارنا من خلال الاعتراف المهني والإنجازات" }
    ],
    affiliations: [
      { name: "جمعية المحامين الأمريكيين", logo: "⚖️", id: 1 },
      { name: "جمعية المحامين بالولاية", logo: "📝", id: 2 },
      { name: "محامو المحاكمات الوطنية", logo: "👨‍⚖️", id: 3 },
      { name: "مجلس أخلاقيات القانون", logo: "📘", id: 4 }
    ],
    tiers: [
      { name: "مبتدئ", description: "مثالي للمشاريع الصغيرة والنماذج الأولية", price: "$2,500", duration: "2-3 أسابيع", icon: "🚀", popular: false, features: ["تطبيق صفحة واحدة", "تصميم متجاوب", "تحسين SEO أساسي", "دمج نموذج الاتصال", "جولة مراجعة واحدة", "دعم لمدة أسبوعين"] },
      { name: "محترف", description: "مثالي للأعمال المتنامية", price: "$5,500", duration: "4-6 أسابيع", icon: "⭐", popular: true, features: ["موقع متعدد الصفحات", "تصميم UI/UX مخصص", "إعداد SEO متقدم", "دمج CMS", "3 جولات مراجعة", "دعم لمدة شهر", "إعداد تحليلات", "تحسين الأداء"] },
      { name: "مؤسسة", description: "حلول رقمية كاملة", price: "$9,500+", duration: "8+ أسابيع", icon: "🏢", popular: false, features: ["تطبيق كامل", "وظائف مخصصة", "دمج التجارة الإلكترونية", "تطوير API", "مراجعات غير محدودة", "دعم لمدة 3 أشهر", "تطوير ذو أولوية", "مدير مشروع مخصص"] }
    ],
    phases: [
      { phase: "البدء والتخطيط", icon: "🎯", description: "اكتشاف المشروع وجلسة استراتيجية شاملة", deliverables: ["خارطة طريق المشروع", "المواصفات التقنية", "اتفاق الجدول الزمني"] },
      { phase: "التصميم والتطوير", icon: "⚡", description: "تطوير سريع مع تحديثات منتظمة", deliverables: ["عروض أسبوعية", "نماذج التصميم", "معالم التطوير"] },
      { phase: "الاختبار والجودة", icon: "🔍", description: "اختبار شامل وضمان الجودة", deliverables: ["اختبار المستخدم", "تدقيق الأداء", "مراجعة الأمان"] },
      { phase: "الإطلاق والتسليم", icon: "🚀", description: "نشر سلس وتسليم المشروع بالكامل", deliverables: ["النشر النهائي", "التوثيق", "جلسة تدريب"] }
    ],
    supportPackages: [
      { name: "رعاية أساسية", price: "$150/شهر", icon: "🛡️", features: ["تحديثات الأمان", "إصلاح الأخطاء", "صيانة أساسية", "دعم عبر البريد الإلكتروني", "وقت استجابة 48 ساعة"] },
      { name: "خطة النمو", price: "$350/شهر", icon: "📈", features: ["كل شيء في الأساسي", "تحسين الأداء", "تحديثات المحتوى", "مراقبة SEO", "وقت استجابة 24 ساعة", "تقارير شهرية"] },
      { name: "رعاية المؤسسة", price: "$650/شهر", icon: "🏢", features: ["كل شيء في النمو", "دعم ذو أولوية", "تحليلات متقدمة", "استشارات استراتيجية", "استجابة طارئة خلال 4 ساعات", "ساعات تطوير مخصصة"] }
    ],
    successStory: {
      title: "تحقيق نصر بارز في الملكية الفكرية",
      description: "كيف دافعنا عن شركة ناشئة تقنية ضد دعوى انتهاك براءة اختراع من عملاق الصناعة، وحققنا ليس فقط رفض الدعوى بل أيضًا اتفاقية ترخيص لصالح العميل.",
      challenges: ["دعوى بملايين الدولارات مع احتمال إفلاس العميل", "بحث مبتكر في الأعمال السابقة ومفاوضات استراتيجية", "رفض الدعوى + اتفاقية ترخيص مربحة للعميل"],
      testimonial: { quote: "حولت Liberty Legal Partners كارثة محتملة إلى انتصار كبير لشركتنا. خبرتهم وتفانيهم أحدثا الفرق.", author: "الرئيس التنفيذي لشركة ناشئة تقنية" }
    }
  },
  he: {
    heroTitle: "שירותי כלי AI",
    heroDesc: "גלה את כוח ה-AI עם מערך השירותים החדשניים שלנו.",
    services: [
      { title: "עיצוב ופיתוח אתרים", icon: "💻", image: ser1, description: "אתרים ואפליקציות מותאמות לביצועים וחווית משתמש יפה.", path: "/web-design" },
      { title: "עיצוב UI/UX", icon: "🎨", image: ser1, description: "ממשקים וזרימות משתמש אינטואיטיביות ומרתקות.", path: "/ui-ux-design" },
      { title: "אסטרטגיית מותג", icon: "🚀", image: ser3, description: "בניית מותגים בלתי נשכחים עם זהות חזותית ומסרים חזקים.", path: "/brand-strategy" },
      { title: "פתרונות מסחר אלקטרוני", icon: "🛒", image: ser2, description: "חנויות אונליין עם חווית קנייה חלקה ואינטגרציית תשלום מאובטחת.", path: "/ecommerce" },
      { title: "יצירת תוכן", icon: "✍️", image: ser4, description: "כתיבה, בלוגים ותוכן דיגיטלי להגדלת קהל ולשיפור SEO.", path: "/content-creation" },
      { title: "SEO ושיווק דיגיטלי", icon: "📈", image: ser5, description: "אסטרטגיות להגדלת הנוכחות והגעה ללקוחות הנכונים.", path: "/seo-marketing" }
    ],
    differentiators: [
      { title: "יחס אישי", desc: "שירות בוטיק עם תקשורת ישירה ופתרונות מותאמים לכל לקוח.", id: 1 },
      { title: "מומחיות יצירתית וטכנית", desc: "שילוב חשיבה עיצובית עם ידע טכני לתוצאות יוצאות דופן.", id: 2 },
      { title: "גישה מוכוונת תוצאות", desc: "התמקדות בהשגת השפעה מדידה וערך ארוך טווח למותג שלך.", id: 3 }
    ],
    faqs: [
      { question: "איך אדע אם יש לי תיק משפטי תקף?", answer: "הדרך הטובה ביותר היא לקבוע פגישת ייעוץ בה נבחן את מצבך ונספק חוות דעת כנה על האפשרויות המשפטיות שלך.", id: 1 },
      { question: "מהם הסדרי התשלום?", answer: "אנו מציעים אפשרויות תשלום גמישות בהתאם למקרה שלך, כולל תעריפים לפי שעה, תעריפים קבועים ותעריפים מותנים.", id: 2 },
      { question: "כמה זמן ייקח לפתור את התיק שלי?", answer: "משך התיק תלוי במורכבות, בלוח הזמנים של בית המשפט ובאפשרות להסדר. ניתן הערכה ריאלית לאחר בדיקת התיק.", id: 3 },
      { question: "האם התיק שלי יגיע לבית המשפט?", answer: "רוב התיקים האזרחיים מסתיימים בהסדר, אך אנו מכינים כל תיק כאילו יגיע לבית המשפט.", id: 4 },
      { question: "באיזו תדירות אקבל עדכונים?", answer: "תקבל עדכונים קבועים בכל שלב חשוב, והצוות שלנו תמיד זמין לשאלותיך.", id: 5 }
    ],
    recognitions: [
      { id: 1, title: "משרד עורכי הדין הטוב ביותר 2023", issuer: "סקירה משפטית לאומית", icon: "🏆", description: "הוכרנו למצוינות בשירות לקוחות ותוצאות תיק" },
      { id: 2, title: "100 עורכי הדין המובילים למשפטים", issuer: "אגודת עורכי הדין האמריקאית למשפטים", icon: "⭐", description: "מספר עורכי דין שלנו נבחרו לרשימה היוקרתית הזו" },
      { id: 3, title: "דירוג AV מצוין", issuer: "Martindale-Hubbell", icon: "📊", description: "הדירוג הגבוה ביותר ליכולת משפטית וסטנדרטים אתיים" },
      { id: 4, title: "עורכי דין מצטיינים", issuer: "Thomson Reuters", icon: "🔝", description: "נבחרנו בזכות הכרה מקצועית והישגים" }
    ],
    affiliations: [
      { name: "אגודת עורכי הדין האמריקאית", logo: "⚖️", id: 1 },
      { name: "אגודת עורכי הדין המדינתית", logo: "📝", id: 2 },
      { name: "עורכי הדין הלאומיים למשפטים", logo: "👨‍⚖️", id: 3 },
      { name: "מועצת אתיקה משפטית", logo: "📘", id: 4 }
    ],
    tiers: [
      { name: "מתחיל", description: "מושלם לפרויקטים קטנים ואבות טיפוס", price: "$2,500", duration: "2-3 שבועות", icon: "🚀", popular: false, features: ["אפליקציה בדף אחד", "עיצוב רספונסיבי", "אופטימיזציית SEO בסיסית", "שילוב טופס יצירת קשר", "סבב תיקונים אחד", "תמיכה לשבועיים"] },
      { name: "מקצועי", description: "אידיאלי לעסקים מתפתחים", price: "$5,500", duration: "4-6 שבועות", icon: "⭐", popular: true, features: ["אתר רב-דפים", "עיצוב UI/UX מותאם אישית", "הגדרת SEO מתקדמת", "שילוב CMS", "3 סבבי תיקונים", "תמיכה לחודש", "הגדרת אנליטיקות", "אופטימיזציית ביצועים"] },
      { name: "ארגוני", description: "פתרונות דיגיטליים מלאים", price: "$9,500+", duration: "8+ שבועות", icon: "🏢", popular: false, features: ["אפליקציה מלאה", "פונקציונליות מותאמת אישית", "שילוב מסחר אלקטרוני", "פיתוח API", "תיקונים ללא הגבלה", "תמיכה ל-3 חודשים", "פיתוח בעדיפות", "מנהל פרויקט ייעודי"] }
    ],
    phases: [
      { phase: "התחלה ותכנון", icon: "🎯", description: "גילוי פרויקט ומפגש אסטרטגיה מקיף", deliverables: ["מפת דרכים לפרויקט", "מפרט טכני", "הסכם לוח זמנים"] },
      { phase: "עיצוב ופיתוח", icon: "⚡", description: "פיתוח זריז עם עדכונים שוטפים", deliverables: ["הדגמות שבועיות", "מודלים עיצוביים", "אבני דרך בפיתוח"] },
      { phase: "בדיקות ואיכות", icon: "🔍", description: "בדיקות קפדניות ותהליך הבטחת איכות", deliverables: ["בדיקות משתמש", "בדיקת ביצועים", "סקירת אבטחה"] },
      { phase: "השקה והעברה", icon: "🚀", description: "הפצה חלקה והעברת פרויקט מלאה", deliverables: ["הפצה סופית", "תיעוד", "מפגש הדרכה"] }
    ],
    supportPackages: [
      { name: "טיפול בסיסי", price: "$150/חודש", icon: "🛡️", features: ["עדכוני אבטחה", "תיקוני באגים", "תחזוקה בסיסית", "תמיכה במייל", "זמן תגובה 48 שעות"] },
      { name: "תוכנית צמיחה", price: "$350/חודש", icon: "📈", features: ["הכל בבסיסי", "אופטימיזציית ביצועים", "עדכוני תוכן", "מעקב SEO", "זמן תגובה 24 שעות", "דוחות חודשיים"] },
      { name: "טיפול ארגוני", price: "$650/חודש", icon: "🏢", features: ["הכל בצמיחה", "תמיכה בעדיפות", "אנליטיקות מתקדמות", "ייעוץ אסטרטגי", "תגובה דחופה תוך 4 שעות", "שעות פיתוח מותאמות אישית"] }
    ],
    successStory: {
      title: "הישג משמעותי בקניין רוחני",
      description: "איך הגנו על סטארטאפ טכנולוגי מתביעת פטנט מצד ענק תעשייתי, והשגנו לא רק דחייה אלא גם הסכם רישוי לטובת הלקוח.",
      challenges: ["תביעה של מיליוני דולרים עם פוטנציאל לפשיטת רגל ללקוח", "מחקר חדשני באומנות קודמת ומשא ומתן אסטרטגי", "דחיית התביעה + הסכם רישוי רווחי ללקוח"],
  testimonial: { quote: "Liberty Legal Partners הפכו אסון פוטנציאלי לניצחון גדול עבור החברה שלנו. המומחיות והמסירות שלהם עשו את ההבדל.", author: "מנכ\"ל סטארטאפ טכנולוגי" }
    }
  }
};

export default function Services() {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  useEffect(() => {
    const handler = (e) => setLanguage(e.detail);
    window.addEventListener('languageChange', handler);
    return () => window.removeEventListener('languageChange', handler);
  }, []);
  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const navigate = useNavigate();
  const {
    heroTitle,
    heroDesc,
    services,
    differentiators,
    faqs,
    recognitions,
    affiliations,
    tiers,
    phases,
    supportPackages,
    successStory
  } = translations[language];

  return (
    <div className="w-full min-h-screen bg-white dark:bg-black">
      {/* Hero Section with Background Video & Tagline (Full Screen) */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src={servicesVideo}
          autoPlay
          loop
          muted
        />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-10 h-full">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg text-center"
          >
            {heroTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto text-center"
          >
            {heroDesc}
          </motion.p>
        </div>
      </section>
      {/* Section 2: Detailed Service Tabs */}
      <div className="max-w-7xl mx-auto mb-20 bg-gradient-to-br from-blue-50 to-blue-200 rounded-3xl shadow-2xl overflow-hidden dark:bg-slate-900 mt-10 border border-blue-100 dark:border-slate-800">
        <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center pt-10 tracking-tight">My Services</h2>
        <div className="p-8">
          <div className="flex flex-wrap justify-center border-b border-blue-200 mb-8 gap-2">
            {services.map((service, index) => (
              <button
                key={index}
                className={`py-3 px-7 font-semibold rounded-full transition-all duration-300 shadow-sm mx-2 mb-2 text-lg ${activeTab === index ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-white text-blue-700 hover:bg-blue-100 hover:text-blue-900'}`}
                onClick={() => setActiveTab(index)}
              >
                <span className="mr-2 text-2xl align-middle">{service.icon}</span>
                {service.title}
              </button>
            ))}
          </div>
          <div className="p-4">
            <div className="flex flex-col md:flex-row items-start gap-10">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center">
                  <span className="mr-2 text-3xl">{services[activeTab].icon}</span>
                  {services[activeTab].title}
                </h3>
                <p className="text-blue-900 mb-4 dark:text-blue-100 text-lg">
                  {services[activeTab].description}
                </p>
                <ul className="list-disc list-inside text-blue-700 space-y-2 mb-6 dark:text-blue-200">
                  {services[activeTab].title === 'Web Design & Development' && (
                    <>
                      <li>Custom website and web app creation</li>
                      <li>Responsive, mobile-friendly layouts</li>
                      <li>Performance optimization and SEO</li>
                      <li>Maintenance and support</li>
                    </>
                  )}
                  {services[activeTab].title === 'UI/UX Design' && (
                    <>
                      <li>Wireframing and prototyping</li>
                      <li>User research and testing</li>
                      <li>Design systems and style guides</li>
                      <li>Conversion-focused interfaces</li>
                    </>
                  )}
                  {services[activeTab].title === 'Brand Strategy' && (
                    <>
                      <li>Logo and identity design</li>
                      <li>Brand messaging and positioning</li>
                      <li>Visual systems and guidelines</li>
                      <li>Market research and analysis</li>
                    </>
                  )}
                  {services[activeTab].title === 'E-Commerce Solutions' && (
                    <>
                      <li>Online store setup and customization</li>
                      <li>Payment gateway integration</li>
                      <li>Product management and analytics</li>
                      <li>Security and scalability</li>
                    </>
                  )}
                  {services[activeTab].title === 'Content Creation' && (
                    <>
                      <li>Copywriting and blogging</li>
                      <li>SEO-driven content</li>
                      <li>Social media assets</li>
                      <li>Content strategy and planning</li>
                    </>
                  )}
                  {services[activeTab].title === 'SEO & Digital Marketing' && (
                    <>
                      <li>SEO audits and optimization</li>
                      <li>Digital ad campaigns</li>
                      <li>Analytics and reporting</li>
                      <li>Growth strategy consulting</li>
                    </>
                  )}
                </ul>
                <button
                  className="bg-blue-700 hover:bg-blue-900 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 text-lg"
                  onClick={() => navigate(services[activeTab].path)}
                >
                  Get Started
                </button>
              </div>
              <div className="w-full md:w-96 h-72 bg-gradient-to-br from-blue-400 to-blue-700 rounded-2xl flex items-center justify-center overflow-hidden shadow-xl border border-blue-200 dark:border-slate-800">
                <img
                  src={services[activeTab].image}
                  alt={services[activeTab].title}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Service Tiers & Pricing Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-blue-700 dark:text-blue-300 font-medium text-sm">Service Tiers</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mb-6">
              Choose Your <span className="text-blue-600 dark:text-blue-400">Perfect Fit</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Flexible service packages designed to match your project scope, timeline, and budget
            </p>
          </div>

          {/* Pricing Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {tiers.map((tier, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 border-2 transition-all duration-500 hover:scale-105 ${tier.popular
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-2xl'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-500'
                    }`}
              >
                {/* Popular Badge */}
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Tier Header */}
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-800 rounded-2xl flex items-center justify-center text-2xl mb-4 mx-auto">
                    {tier.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {tier.description}
                  </p>
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                      {tier.price}
                    </span>
                    {tier.price !== "Custom" && (
                      <span className="text-gray-500 dark:text-gray-400">/project</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {tier.duration}
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <span className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </span>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${tier.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 dark:bg-gray-700 text-black dark:text-white hover:bg-blue-600 hover:text-white'
                      }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>

          {/*
          <div className="text-center">
            <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-700 bg-blue-100 rounded-full hover:bg-blue-200 transition-colors duration-300">
              <svg className="w-5 h-5 mr-2 -ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v4.586l3.293-3.293a1 1 0 011.414 1.414l-5 5a1 1 0 01-1.414 0l-5-5a1 1 0 011.414-1.414L9 8.586V4a1 1 0 011-1z" clipRule="evenodd"></path></svg>
              Load More Plans
            </button>
          </div>
          */}
        </div>
      </section>

      {/* Project Delivery & Support Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-blue-700 dark:text-blue-300 font-medium text-sm">Delivery & Support</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mb-6">
              Beyond <span className="text-blue-600 dark:text-blue-400">Development</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Comprehensive support and maintenance to ensure your project's long-term success
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Delivery Process */}
            <div>
              <h3 className="text-3xl font-bold text-black dark:text-white mb-8">
                Seamless <span className="text-blue-600 dark:text-blue-400">Project Delivery</span>
              </h3>

              <div className="space-y-6">
                {phases.map((phase, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-2xl flex items-center justify-center text-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      {phase.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-black dark:text-white mb-2">
                        {phase.phase}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-3">
                        {phase.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {phase.deliverables.map((deliverable, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium"
                          >
                            {deliverable}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Packages */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-black dark:text-white mb-6 text-center">
                Ongoing Support Packages
              </h3>

              <div className="space-y-6">
                {supportPackages.map((plan, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:border-blue-500 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-2xl flex items-center justify-center text-lg">
                          {plan.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-black dark:text-white">{plan.name}</h4>
                          <div className="text-blue-600 dark:text-blue-400 font-semibold">
                            {plan.price}
                          </div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Select
                      </button>
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Support CTA */}
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-200 dark:border-blue-800">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-800 rounded-2xl flex items-center justify-center text-sm">
                    💬
                  </div>
                  <div>
                    <div className="font-semibold text-black dark:text-white text-sm">
                      Need Immediate Help?
                    </div>
                    <div className="text-gray-600 dark:text-gray-300 text-xs">
                      Emergency support available for critical issues
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-gradient-to-r from-gray-800 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-stretch gap-12 ">
            {/* Left Column - Header */}
            <div className="lg:w-2/5 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Why We're The Right Firm For You</h2>
              <p className="text-lg text-white-200">
                In a crowded legal market, our distinct approach sets us apart and delivers superior value for our clients.
              </p>
            </div>

            {/* Right Column - Differentiators */}
            <div className="lg:w-3/5">
              <div className="grid grid-cols-1 gap-6">
                {differentiators.map((item, index) => (
                  <div key={item.id} className="p-6 bg-white bg-opacity-10 backdrop-filter backdrop-blur-sm rounded-xl border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300">
                    <div className="flex items-start">
                      <span className="text-2xl mr-4 text-blue-400">{index + 1}.</span>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-white-200">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Content */}
            <div className="lg:w-1/2">
              <span className="inline-block px-3 py-1 bg-blue-100 text-white-700 dark:text-black text-sm font-medium rounded-full mb-4">
                Success Story
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-6 dark:text-white">{successStory.title}</h2>
              <p className="text-lg text-gray-600 mb-4 dark:text-white">
                {successStory.description}
              </p>
              <ul className="text-gray-600 mb-8 space-y-2">
                {successStory.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start dark:text-white">
                    <svg className="h-5 w-5 text-blue-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>

            </div>

            {/* Image/Visual Placeholder */}
            <div className="lg:w-1/2 flex flex-col justify-center h-full">
              <div className=" rounded-2xl h-96 flex flex-col items-center justify-center p-8 border border-gray-200  dark:bg-gray-900">
                <blockquote className="italic text-lg text-gray-700 mb-6 max-w-md mx-auto dark:text-white">
                  "{successStory.testimonial.quote}"
                </blockquote>
                <div className="font-semibold text-blue-700 mb-4">{successStory.testimonial.author}</div>
                <ul className="text-gray-700 space-y-2 text-left max-w-md mx-auto">
                  {successStory.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start dark:text-white">
                      <svg className="h-5 w-5 text-[#2874f0] mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
     
      <section className="py-16 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-4 dark:text-white">Frequently Asked Questions</h2>
              <p className="text-lg text-gray-600 dark:text-white">Find answers to common questions about our legal services and processes.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={faq.id} className="border border-gray-200 rounded-lg overflow-hidden ">
                  <button
                    className="flex justify-between items-center w-full p-6 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 dark:bg-gray-900 "
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={openIndex === index}
                  >
                    <span className="text-lg font-medium text-gray-800 dark:text-white">{faq.question}</span>
                    <svg
                      className={`w-5 h-5 text-blue-600 transition-transform duration-300 ${openIndex === index ? 'transform rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out  ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}
                    aria-hidden={openIndex !== index}
                  >
                    <div className="p-6 bg-white dark:bg-gray-800">
                      <p className="text-gray-600 dark:text-white">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>


          </div>
        </div>
      </section>
    </div>
  );
}
