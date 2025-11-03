import { useRef, useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import about1 from '../images/about-1.jpg';
import about2 from '../images/about-2.jpg';
import videohero from "../images/service-3.mp4"; // Changed to portfolio theme
import team1 from '../images/team1.jpg';
import team2 from '../images/team2.jpg';
import team3 from '../images/team3.jpg';
import team4 from '../images/team4.jpg';

// Translations object for multi-language support
const translations = {
  en: {
    // Hero Section
    heroTitle: "Creative Developer & Designer",
    heroSubtitle: "Transforming ideas into exceptional digital experiences with innovative design and cutting-edge technology.",

    // Mission Section
    missionTitle: "My Mission",
    missionQuote: "To create digital solutions that not only look beautiful but also drive real business results and enhance user experiences.",
    philosophyTitle: "My Philosophy",
    philosophyText1: "As a passionate digital creator, I believe that great design and technology should work together seamlessly to solve real problems and create meaningful connections between brands and their audiences.",
    philosophyText2: "I approach every project with a user-centered mindset, combining creative design with technical excellence to deliver solutions that exceed expectations and stand the test of time.",
    valuesTitle: "My Values",
    integrityLabel: "Quality:",
    integrityText: "Uncompromising commitment to excellence in every detail",
    excellenceLabel: "Innovation:",
    excellenceText: "Staying ahead with the latest technologies and design trends",
    clientFocusLabel: "Collaboration:",
    clientFocusText: "Working together as partners to achieve your vision",
    innovationLabel: "Reliability:",
    innovationText: "Consistent delivery of projects on time and within budget",

    // Journey Section
    journeyTitle: "My Journey",
    journeySubtitle: "From passionate beginner to experienced digital creator - my path of continuous learning and growth.",

    // Timeline Data
    timeline: [
      { year: '2018', title: 'First Freelance Project', description: 'Started my freelance journey with small web design projects while learning development.' },
      { year: '2019', title: 'Full-Stack Mastery', description: 'Expanded skills to include full-stack development and advanced JavaScript frameworks.' },
      { year: '2020', title: 'Design System Expertise', description: 'Developed expertise in creating scalable design systems and component libraries.' },
      { year: '2021', title: 'International Clients', description: 'Started working with international clients and remote teams across different timezones.' },
      { year: '2023', title: 'AI Integration', description: 'Began incorporating AI and machine learning into digital solutions for enhanced user experiences.' },
    ],

    // Legacy Section
    legacyTitle: "My Creative Process",
    legacySubtitle: "A proven approach that combines strategic thinking with creative execution to deliver outstanding results.",
    pioneeringTitle: "Design-Driven Development",
    pioneeringText: "I bridge the gap between design and development, ensuring that every pixel is implemented with precision and every interaction feels intuitive. My process involves thorough research, prototyping, and testing to create solutions that users love.",
    casesWon: "Projects Completed",
    clientSatisfaction: "Client Satisfaction",
    yearsExperience: "Years Experience",
    trustTitle: "Building Lasting Partnerships",
    trustText: "The best projects come from strong collaborations. I work closely with clients to understand their vision, challenges, and goals, creating partnerships that extend beyond single projects.",
    trustQuote: "Great digital products are born from the perfect marriage of creative vision and technical excellence.",

    // Skills Section
    skillsTitle: "My Expertise",
    skillsSubtitle: "A diverse skill set that allows me to handle projects from concept to deployment.",

    // Skills
    skills: [
      { name: 'Frontend Development', role: 'React, Next.js, Vue', specialty: 'Modern JavaScript Frameworks' },
      { name: 'UI/UX Design', role: 'Figma, Adobe XD', specialty: 'User-Centered Design' },
      { name: 'Full-Stack', role: 'Node.js, Python', specialty: 'Backend Development' },
      { name: 'Mobile Development', role: 'React Native', specialty: 'Cross-Platform Apps' },
    ],

    // Services
    services: [
      { title: 'Web Development', description: 'Custom websites and web applications built with modern technologies and best practices.' },
      { title: 'UI/UX Design', description: 'User-centered design solutions that enhance engagement and drive conversions.' },
      { title: 'Mobile Apps', description: 'Cross-platform mobile applications that provide seamless user experiences.' },
      { title: 'E-commerce Solutions', description: 'Complete online store development with secure payment integration.' },
    ],

    // CTA Section
    ctaTitle: "Start Your Project",
    ctaText: "Ready to bring your ideas to life? Let's discuss your project and create something amazing together.",
    ctaButton: "Get In Touch"
  },
  ar: {
    // Hero Section
    heroTitle: "مطور ومصمم مبدع",
    heroSubtitle: "تحويل الأفكار إلى تجارب رقمية استثنائية بتصميم مبتكر وتكنولوجيا متطورة.",

    // Mission Section
    missionTitle: "مهمتي",
    missionQuote: "إنشاء حلول رقمية لا تبدو جميلة فحسب، بل تحقق أيضاً نتائج أعمال حقيقية وتعزز تجارب المستخدم.",
    philosophyTitle: "فلسفتي",
    philosophyText1: "كمبدع رقمي شغوف، أؤمن أن التصميم الرائع والتكنولوجيا يجب أن يعملا معاً بسلاسة لحل المشاكل الحقيقية وخلق روابط ذات معنى بين العلامات التجارية وجماهيرها.",
    philosophyText2: "أقترب من كل مشروع بعقلية تركز على المستخدم، أجمع بين التصميم الإبداعي والتميز التقني لتقديم حلول تتجاوز التوقاعات وتصمد أمام اختبار الزمن.",
    valuesTitle: "قيمي",
    integrityLabel: "الجودة:",
    integrityText: "التزام لا يتزعزع بالتميز في كل تفصيلة",
    excellenceLabel: "الابتكار:",
    excellenceText: "البقاء في المقدمة بأحدث التقنيات واتجاهات التصميم",
    clientFocusLabel: "التعاون:",
    clientFocusText: "العمل معاً كشركاء لتحقيق رؤيتك",
    innovationLabel: "الموثوقية:",
    innovationText: "تسليم متسق للمشاريع في الوقت المحدد وفي حدود الميزانية",

    // Journey Section
    journeyTitle: "رحلتي",
    journeySubtitle: "من مبتدئ شغوف إلى مبدع رقمي خبير - مساري في التعلم المستمر والنمو.",

    // Timeline Data
    timeline: [
      { year: '2018', title: 'أول مشروع مستقل', description: 'بدأت رحلتي المستقلة بمشاريع تصميم ويب صغيرة أثناء تعلم التطوير.' },
      { year: '2019', title: 'إتقان التطوير الشامل', description: 'وسعت مهاراتي لتشمل التطوير الشامل وأطر عمل جافاسكريبت المتقدمة.' },
      { year: '2020', title: 'خبرة أنظمة التصميم', description: 'طورت خبرة في إنشاء أنظمة تصميم قابلة للتطوير ومكتبات المكونات.' },
      { year: '2021', title: 'عملاء دوليون', description: 'بدأت العمل مع عملاء دوليين وفرق عن بعد عبر مناطق زمنية مختلفة.' },
      { year: '2023', title: 'دمج الذكاء الاصطناعي', description: 'بدأت دمج الذكاء الاصطناعي وتعلم الآلة في الحلول الرقمية لتحسين تجارب المستخدم.' },
    ],

    // Legacy Section
    legacyTitle: "عملية الإبداع لدي",
    legacySubtitle: "نهج مثبت يجمع بين التفكير الاستراتيجي والتنفيذ الإبداعي لتقديم نتائج متميزة.",
    pioneeringTitle: "تطوير مدفوع بالتصميم",
    pioneeringText: "أقوم بردم الفجوة بين التصميم والتطوير، مضمنًا تنفيذ كل بكسل بدقة وأن كل تفاعل يشعر بأنه بديهي. تتضمن عمليتي بحثاً شاملاً، ونماذج أولية، واختباراً لإنشاء حلول يحبها المستخدمون.",
    casesWon: "مشاريع مكتملة",
    clientSatisfaction: "رضا العملاء",
    yearsExperience: "سنوات الخبرة",
    trustTitle: "بناء شراكات دائمة",
    trustText: "أفضل المشاريع تأتي من تعاون قوي. أعمل بشكل وثيق مع العملاء لفهم رؤيتهم، وتحدياتهم، وأهدافهم، مبدءاً شراكات تمتد beyond المشاريع الفردية.",
    trustQuote: "تولد المنتجات الرقمية الرائعة من الزواج المثالي بين الرؤية الإبداعية والتميز التقني.",

    // Skills Section
    skillsTitle: "خبراتي",
    skillsSubtitle: "مجموعة مهارات متنوعة تسمح لي بمعالجة المشاريع من المفهوم إلى النشر.",

    // Skills
    skills: [
      { name: 'تطوير الواجهة الأمامية', role: 'React, Next.js, Vue', specialty: 'أطر عمل جافاسكريبت الحديثة' },
      { name: 'تصميم واجهة المستخدم', role: 'Figma, Adobe XD', specialty: 'تصميم يركز على المستخدم' },
      { name: 'تطوير شامل', role: 'Node.js, Python', specialty: 'تطوير الواجهة الخلفية' },
      { name: 'تطوير الجوال', role: 'React Native', specialty: 'تطبيقات متعددة المنصات' },
    ],

    // Services
    services: [
      { title: 'تطوير الويب', description: 'مواقع ويب وتطبيقات ويب مخصصة مبنية بتقنيات حديثة وأفضل الممارسات.' },
      { title: 'تصميم واجهة المستخدم', description: 'حلول تصميم تركز على المستخدم تعزز المشاركة وتدفع التحويلات.' },
      { title: 'تطبيقات الجوال', description: 'تطبيقات جوال متعددة المنصات توفر تجارب مستخدم سلسة.' },
      { title: 'حلول التجارة الإلكترونية', description: 'تطوير متجر إلكتروني كامل مع دمج دفع آمن.' },
    ],

    // CTA Section
    ctaTitle: "ابدأ مشروعك",
    ctaText: "مستعد لتحويل أفكارك إلى واقع؟ دعنا نناقش مشروعك ونخلق شيئاً مذهلاً معاً.",
    ctaButton: "تواصل معي"
  },
  he: {
    // Hero Section
    heroTitle: "מפתח ומעצב יצירתי",
    heroSubtitle: "הפיכת רעיונות לחוויות דיגיטליות יוצאות דופן עם עיצוב חדשני וטכנולוגיה מתקדמת.",

    // Mission Section
    missionTitle: "המשימה שלי",
    missionQuote: "ליצור פתרונות דיגיטליים שלא רק נראים יפה אלא גם מניבים תוצאות עסקיות אמיתיות ומשפרות חוויות משתמש.",
    philosophyTitle: "הפילוסופיה שלי",
    philosophyText1: "כיוצר דיגיטלי נלהב, אני מאמין שעיצוב מעולה וטכנולוגיה צריכים לעבוד יחד בצורה חלקה כדי לפתור בעיות אמיתיות וליצור קשרים משמעותיים בין מותגים לקהליהם.",
    philosophyText2: "אני ניגש לכל פרויקט עם חשיבה ממוקדת משתמש, משלבת עיצוב יצירתי עם מצוינות טכנית כדי לספק פתרונות שעולים על הציפיות ועומדים במבחן הזמן.",
    valuesTitle: "הערכים שלי",
    integrityLabel: "איכות:",
    integrityText: "מחויבות בלתי מתפשרת למצוינות בכל פרט",
    excellenceLabel: "חדשנות:",
    excellenceText: "להישאר בחזית עם הטכנולוגיות והמגמות העיצוביות האחרונות",
    clientFocusLabel: "שיתוף פעולה:",
    clientFocusText: "עבודה משותפת כשותפים להשגת החזון שלך",
    innovationLabel: "אמינות:",
    innovationText: "אספקה עקבית של פרויקטים בזמן ובתוך התקציב",

    // Journey Section
    journeyTitle: "המסע שלי",
    journeySubtitle: "מתחיל נלהב ליוצר דיגיטלי מנוסה - הדרך שלי של למידה מתמדת וצמיחה.",

    // Timeline Data
    timeline: [
      { year: '2018', title: 'פרויקט פרילנס ראשון', description: 'התחלתי את מסע הפרילנס שלי עם פרויקטים קטנים של עיצוב אתרים תוך כדי לימוד פיתוח.' },
      { year: '2019', title: 'שליטה בפול-סטק', description: 'הרחבתי את הכישורים לכלול פיתוח פול-סטק ומסגרות JavaScript מתקדמות.' },
      { year: '2020', title: 'מומחיות במערכות עיצוב', description: 'פיתחתי מומחיות ביצירת מערכות עיצוב ניתנות להרחבה וספריות רכיבים.' },
      { year: '2021', title: 'לקוחות בינלאומיים', description: 'התחלתי לעבוד עם לקוחות בינלאומיים וצוותים מרוחקים across אזורי זמן שונים.' },
      { year: '2023', title: 'שילוב בינה מלאכותית', description: 'התחלתי לשלב בינה מלאכותית ולמידת מכונה בפתרונות דיגיטליים לשיפור חוויות משתמש.' },
    ],

    // Legacy Section
    legacyTitle: "תהליך היצירה שלי",
    legacySubtitle: "גישה מוכחת המשלבת חשיבה אסטרטגית עם ביצוע יצירתי כדי לספק תוצאות יוצאות דופן.",
    pioneeringTitle: "פיתוח מונחה עיצוב",
    pioneeringText: "אני מגשר על הפער בין עיצוב לפיתוח, מוודא שכל פיקסל מיושם בדייקנות וכל אינטראקציה מרגישה אינטואיטיבית. התהליך שלי כולל מחקר יסודי, אבות טיפוס ובדיקות כדי ליצור פתרונות שהמשתמשים אוהבים.",
    casesWon: "פרויקטים שהושלמו",
    clientSatisfaction: "שביעות רצון לקוחות",
    yearsExperience: "שנות ניסיון",
    trustTitle: "בניית שותפויות מתמשכות",
    trustText: "הפרויקטים הטובים ביותר מגיעים משיתופי פעולה חזקים. אני עובד בצמוד עם לקוחות כדי להבין את החזון, האתגרים והיעדים שלהם, יוצר שותפויות that extend beyond פרויקטים בודדים.",
    trustQuote: "מוצרים דיגיטליים מעולים נולדים מהשילוב המושלם בין חזון יצירתי למצוינות טכנית.",

    // Skills Section
    skillsTitle: "המומחיות שלי",
    skillsSubtitle: "סט כישורים מגוון המאפשר לי לטפל בפרויקטים מהרעיון ועד לפריסה.",

    // Skills
    skills: [
      { name: 'פיתוח Frontend', role: 'React, Next.js, Vue', specialty: 'מסגרות JavaScript מודרניות' },
      { name: 'עיצוב UI/UX', role: 'Figma, Adobe XD', specialty: 'עיצוב ממוקד משתמש' },
      { name: 'פול-סטק', role: 'Node.js, Python', specialty: 'פיתוח Backend' },
      { name: 'פיתוח מובייל', role: 'React Native', specialty: 'אפליקציות cross-platform' },
    ],

    // Services
    services: [
      { title: 'פיתוח אתרים', description: 'אתרים ויישומי אינטרנט מותאמים אישית שנבנו עם טכנולוגיות מודרניות ושיטות עבודה מומלצות.' },
      { title: 'עיצוב UI/UX', description: 'פתרונות עיצוב ממוקדי משתמש שמגבירים מעורבות ומניעים המרות.' },
      { title: 'אפליקציות מובייל', description: 'אפליקציות מובייל cross-platform המספקות חוויות משתמש חלקות.' },
      { title: 'פתרונות מסחר אלקטרוני', description: 'פיתוח חנות מקוונת מלאה עם אינטגרציית תשלום מאובטחת.' },
    ],

    // CTA Section
    ctaTitle: "התחל את הפרויקט שלך",
    ctaText: "מוכן להפוך את הרעיונות שלך למציאות? בוא נדון בפרויקט שלך וניצור משהו מדהים ביחד.",
    ctaButton: "צור קשר"
  }
};

function AboutUs() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [language, setLanguage] = useState('en');

  // Get current translation data
  const t = translations[language];

  // Dynamic data based on current language
  const services = [
    { icon: '💻', title: t.services[0].title, description: t.services[0].description },
    { icon: '🎨', title: t.services[1].title, description: t.services[1].description },
    { icon: '📱', title: t.services[2].title, description: t.services[2].description },
    { icon: '🛒', title: t.services[3].title, description: t.services[3].description },
  ];

  // Skills data with translation
  const skills = [
    { name: t.skills[0].name, role: t.skills[0].role, specialty: t.skills[0].specialty, image: team1 },
    { name: t.skills[1].name, role: t.skills[1].role, specialty: t.skills[1].specialty, image: team2 },
    { name: t.skills[2].name, role: t.skills[2].role, specialty: t.skills[2].specialty, image: team3 },
    { name: t.skills[3].name, role: t.skills[3].role, specialty: t.skills[3].specialty, image: team4 },
  ];

  // Timeline data with translation
  const timelineData = t.timeline;

  // Refs for scroll animations
  const storyRef = useRef(null);
  const servicesRef = useRef(null);
  const skillsRef = useRef(null);

  const [storyVisible, setStoryVisible] = useState(false);
  const [servicesVisible, setServicesVisible] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);

  // Language change listener
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setLanguage(event.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);

    return () => {
      window.removeEventListener('languageChange', handleLanguageChange);
    };
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2,
    };

    const storyObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStoryVisible(true);
        storyObserver.unobserve(entry.target);
      }
    }, observerOptions);

    const servicesObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setServicesVisible(true);
        servicesObserver.unobserve(entry.target);
      }
    }, observerOptions);

    const skillsObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSkillsVisible(true);
        skillsObserver.unobserve(entry.target);
      }
    }, observerOptions);

    const currentStoryRef = storyRef.current;
    const currentServicesRef = servicesRef.current;
    const currentSkillsRef = skillsRef.current;

    if (currentStoryRef) storyObserver.observe(currentStoryRef);
    if (currentServicesRef) servicesObserver.observe(currentServicesRef);
    if (currentSkillsRef) skillsObserver.observe(currentSkillsRef);

    return () => {
      if (currentStoryRef) storyObserver.unobserve(currentStoryRef);
      if (currentServicesRef) servicesObserver.unobserve(currentServicesRef);
      if (currentSkillsRef) skillsObserver.unobserve(currentSkillsRef);
    };
  }, []);

  const processRef = useRef(null);
  const [processVisible, setProcessVisible] = useState(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2,
    };

    const processObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setProcessVisible(true);
        processObserver.unobserve(entry.target);
      }
    }, observerOptions);

    const currentProcessRef = processRef.current;

    if (currentProcessRef) processObserver.observe(currentProcessRef);

    return () => {
      if (currentProcessRef) processObserver.unobserve(currentProcessRef);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white">
      {/* Hero Section */}
      <motion.section
        className="relative w-screen h-screen m-0 p-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src={videohero}
          autoPlay
          loop
          muted
          ref={videoRef}
        />
        {/* Overlay and Tagline */}
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center z-10 px-4">
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >{t.heroTitle}</motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >{t.heroSubtitle}</motion.p>
        </div>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        className="py-20 px-4 bg-white dark:bg-black"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black dark:text-white">{t.missionTitle}</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-blue-600 italic max-w-4xl mx-auto">
              "{t.missionQuote}"
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-black dark:text-white">{t.philosophyTitle}</h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                {t.philosophyText1}
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                {t.philosophyText2}
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-black dark:text-white">{t.valuesTitle}</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-blue-600 text-xl mr-2">•</span>
                  <span className="text-lg"><strong>{t.integrityLabel}</strong> {t.integrityText}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 text-xl mr-2">•</span>
                  <span className="text-lg"><strong>{t.excellenceLabel}</strong> {t.excellenceText}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 text-xl mr-2">•</span>
                  <span className="text-lg"><strong>{t.clientFocusLabel}</strong> {t.clientFocusText}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 text-xl mr-2">•</span>
                  <span className="text-lg"><strong>{t.innovationLabel}</strong> {t.innovationText}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
  </motion.section>


      {/* Personal Brand Story Section */}
      <motion.section
        className="py-20 bg-white dark:bg-black"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Section */}
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                  alt="Professional Freelancer"
                  className="w-full h-90 object-cover"
                />
              </div>
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white rounded-2xl p-6 shadow-2xl z-20">
                <div className="text-center">
                  <div className="text-2xl font-bold">5+</div>
                  <div className="text-sm opacity-90">Years Experience</div>
                </div>
              </div>
              {/* Background Element */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-100 dark:bg-blue-900/20 rounded-2xl -z-10"></div>
            </div>

            {/* Content Section */}
            <div className="lg:pl-12">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-blue-700 dark:text-blue-300 font-medium text-sm">{language === 'en' ? 'My Story' : language === 'ar' ? 'قصتي' : 'הסיפור שלי'}</span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mb-6">
                {language === 'en' ? 'Crafting Digital Excellence Through ' : language === 'ar' ? 'صياغة التميز الرقمي من خلال ' : 'יצירת מצוינות דיגיטלית באמצעות '}
                <span className="text-blue-600 dark:text-blue-400">{language === 'en' ? 'Creative Code' : language === 'ar' ? 'كود إبداعي' : 'קוד יצירתי'}</span>
              </h2>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {language === 'en'
                  ? "I'm a passionate digital creator who bridges the gap between stunning design and robust technology. With a background in both visual arts and computer science, I bring a unique perspective to every project."
                  : language === 'ar'
                  ? "أنا مبدع رقمي شغوف يجمع بين التصميم الرائع والتكنولوجيا القوية. مع خلفية في الفنون البصرية وعلوم الكمبيوتر، أقدم منظورًا فريدًا لكل مشروع."
                  : "אני יוצר דיגיטלי נלהב שמגשר בין עיצוב מרהיב לטכנולוגיה חזקה. עם רקע באמנות חזותית ומדעי המחשב, אני מביא נקודת מבט ייחודית לכל פרויקט."}
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                {language === 'en'
                  ? "My journey started in design studios, evolved through tech startups, and now thrives in the freelance world where I help businesses transform their digital presence into compelling experiences."
                  : language === 'ar'
                  ? "بدأت رحلتي في استوديوهات التصميم، وتطورت عبر الشركات الناشئة التقنية، والآن أزدهر في عالم العمل الحر حيث أساعد الشركات على تحويل حضورها الرقمي إلى تجارب جذابة."
                  : "המסע שלי התחיל בסטודיואים לעיצוב, התפתח דרך סטארטאפים טכנולוגיים, וכעת משגשג בעולם הפרילנס בו אני עוזר לעסקים להפוך את הנוכחות הדיגיטלית שלהם לחוויות מרתקות."}
              </p>

              {/* Personal Values */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: "🎯", label: language === 'en' ? "Pixel Perfect" : language === 'ar' ? "دقة البكسل" : "פיקסל מושלם", value: language === 'en' ? "Attention to detail" : language === 'ar' ? "الاهتمام بالتفاصيل" : "תשומת לב לפרטים" },
                  { icon: "⚡", label: language === 'en' ? "Fast Delivery" : language === 'ar' ? "تسليم سريع" : "אספקה מהירה", value: language === 'en' ? "Quick turnaround" : language === 'ar' ? "سرعة الإنجاز" : "מהירות ביצוע" },
                  { icon: "🛡️", label: language === 'en' ? "Reliable" : language === 'ar' ? "موثوقية" : "אמינות", value: language === 'en' ? "Consistent quality" : language === 'ar' ? "جودة متسقة" : "איכות עקבית" },
                  { icon: "💡", label: language === 'en' ? "Innovative" : language === 'ar' ? "ابتكار" : "חדשנות", value: language === 'en' ? "Creative solutions" : language === 'ar' ? "حلول إبداعية" : "פתרונות יצירתיים" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-2xl flex items-center justify-center text-lg">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-black dark:text-white text-sm">{item.label}</div>
                      <div className="text-gray-600 dark:text-gray-300 text-xs">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              
            </div>
          </div>
        </div>
  </motion.section>

      {/* Expertise & Approach Section */}
      <motion.section
        className="py-20 bg-gray-50 dark:bg-gray-900"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-blue-700 dark:text-blue-300 font-medium text-sm">{language === 'en' ? 'My Approach' : language === 'ar' ? 'نهجي' : 'הגישה שלי'}</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mb-6">
              {language === 'en' ? 'How I ' : language === 'ar' ? 'كيف أُقدم ' : 'איך אני '}
              <span className="text-blue-600 dark:text-blue-400">{language === 'en' ? 'Create Value' : language === 'ar' ? 'القيمة' : 'יוצר ערך'}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              {language === 'en'
                ? 'A unique blend of creative vision and technical expertise delivered through personalized collaboration'
                : language === 'ar'
                ? 'مزيج فريد من الرؤية الإبداعية والخبرة التقنية يتم تقديمه من خلال التعاون الشخصي'
                : 'שילוב ייחודי של חזון יצירתי ומומחיות טכנית המועבר דרך שיתוף פעולה אישי'}
            </p>
          </div>

          {/* Approach Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🧠",
                title: language === 'en' ? "Strategic Thinking" : language === 'ar' ? "تفكير استراتيجي" : "חשיבה אסטרטגית",
                description: language === 'en' ? "Every project begins with understanding your business goals and target audience" : language === 'ar' ? "كل مشروع يبدأ بفهم أهداف عملك والجمهور المستهدف" : "כל פרויקט מתחיל בהבנת מטרות העסק וקהל היעד שלך",
                features:
                  language === 'en'
                    ? ["Business Analysis", "User Research", "Market Positioning", "Goal Mapping"]
                    : language === 'ar'
                    ? ["تحليل الأعمال", "بحث المستخدم", "تحديد موقع السوق", "تخطيط الأهداف"]
                    : ["ניתוח עסקי", "מחקר משתמשים", "מיצוב שוק", "מיפוי מטרות"]
              },
              {
                icon: "🎨",
                title: language === 'en' ? "Creative Execution" : language === 'ar' ? "تنفيذ إبداعي" : "ביצוע יצירתי",
                description: language === 'en' ? "Transforming ideas into visually stunning and highly functional digital experiences" : language === 'ar' ? "تحويل الأفكار إلى تجارب رقمية مذهلة وعملية للغاية" : "הפיכת רעיונות לחוויות דיגיטליות מרהיבות ופונקציונליות מאוד",
                features:
                  language === 'en'
                    ? ["UI/UX Design", "Brand Identity", "Visual Design", "Interaction Design"]
                    : language === 'ar'
                    ? ["تصميم واجهة المستخدم", "هوية العلامة التجارية", "تصميم بصري", "تصميم التفاعل"]
                    : ["עיצוב UI/UX", "זהות מותג", "עיצוב חזותי", "עיצוב אינטראקציה"]
              },
              {
                icon: "⚙️",
                title: language === 'en' ? "Technical Excellence" : language === 'ar' ? "تميز تقني" : "מצוינות טכנית",
                description: language === 'en' ? "Building robust, scalable solutions with clean code and modern technologies" : language === 'ar' ? "بناء حلول قوية وقابلة للتوسع بكود نظيف وتقنيات حديثة" : "בניית פתרונות חזקים ומדרגים עם קוד נקי וטכנולוגיות מודרניות",
                features:
                  language === 'en'
                    ? ["Full-Stack Development", "Performance Optimization", "Security Best Practices", "SEO Implementation"]
                    : language === 'ar'
                    ? ["تطوير شامل", "تحسين الأداء", "أفضل ممارسات الأمان", "تنفيذ تحسين محركات البحث"]
                    : ["פיתוח פול-סטק", "אופטימיזציית ביצועים", "שיטות אבטחה מומלצות", "יישום SEO"]
              }
            ].map((approach, index) => (
              <div key={index} className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-500 hover:shadow-xl">
                {/* Number Badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>

                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {approach.icon}
                </div>

                <h3 className="text-2xl font-bold text-black dark:text-white mb-4">
                  {approach.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {approach.description}
                </p>

                <div className="space-y-2">
                  {approach.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></span>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

         
        </div>
  </motion.section>

      {/* Personal Philosophy & Work Style Section */}
      <motion.section
        className="py-20 bg-white dark:bg-black"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Work Style */}
            <div>
              <h3 className="text-3xl font-bold text-black dark:text-white mb-8">
                My Work <span className="text-blue-600 dark:text-blue-400">Ethos</span>
              </h3>

              <div className="space-y-6">
                {[
                  {
                    icon: "🤝",
                    title: "Client Partnership",
                    description: "I view every project as a partnership, working closely with you to achieve shared success."
                  },
                  {
                    icon: "🔍",
                    title: "Transparent Process",
                    description: "Clear communication and regular updates ensure you're always informed and in control."
                  },
                  {
                    icon: "🎯",
                    title: "Results Driven",
                    description: "Focus on delivering measurable outcomes that drive your business forward."
                  },
                  {
                    icon: "💎",
                    title: "Quality Focused",
                    description: "Uncompromising attention to detail and commitment to excellence in every deliverable."
                  }
                ].map((ethos, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      {ethos.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-black dark:text-white mb-2">
                        {ethos.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {ethos.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Interests & Beyond Work */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
              <h3 className="text-3xl font-bold text-black dark:text-white mb-6">
                Beyond the <span className="text-blue-600 dark:text-blue-400">Screen</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                When I'm not crafting digital experiences, you'll find me exploring new technologies, contributing to open-source projects,
                and staying inspired by the creative community.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "📚", label: "Continuous Learning", color: "bg-blue-100 dark:bg-blue-800" },
                  { icon: "🌍", label: "Open Source", color: "bg-blue-100 dark:bg-blue-800" },
                  { icon: "🎨", label: "Digital Art", color: "bg-blue-100 dark:bg-blue-800" },
                  { icon: "🚴", label: "Cycling", color: "bg-blue-100 dark:bg-blue-800" }
                ].map((interest, index) => (
                  <div key={index} className="text-center group">
                    <div className={`w-12 h-12 ${interest.color} rounded-2xl flex items-center justify-center text-lg mb-2 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                      {interest.icon}
                    </div>
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {interest.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Fun Fact */}
              <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-800 rounded-2xl flex items-center justify-center text-sm">
                    💡
                  </div>
                  <div>
                    <div className="font-semibold text-black dark:text-white text-sm">Fun Fact</div>
                    <div className="text-gray-600 dark:text-gray-300 text-xs">
                      I've built over 50+ websites and applications for clients across 12 different countries
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  </motion.section>

      

      {/* Creative Process Section */}
  <motion.section
        ref={processRef}
  className={`py-20 px-4 transition-all duration-1000 ${processVisible ? 'opacity-100' : 'opacity-0'}`}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t.legacyTitle}
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl max-w-3xl mx-auto">
              {t.legacySubtitle}
            </p>
          </div>

          {/* Asymmetric content blocks */}
          <div className="space-y-32">
            {/* First block - Text left, visual right */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col lg:flex-row items-center gap-12"
            >
              <div className="lg:w-1/2">
                <div className="relative">
                  <div className="absolute -left-6 -top-6 w-24 h-24 bg-blue-100 rounded-full"></div>
                  <h3 className="text-2xl font-semibold relative z-10 mb-6">{t.pioneeringTitle}</h3>
                </div>
                <p className="text-lg leading-relaxed mb-6">
                  {t.pioneeringText}
                </p>
                <div className="flex items-center space-x-8 text-center">
                  <div>
                    <div className="text-3xl font-bold text-blue-600">80+</div>
                    <div className="text-sm text-gray-600">{t.casesWon}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600">98%</div>
                    <div className="text-sm text-gray-600">{t.clientSatisfaction}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600">5+</div>
                    <div className="text-sm text-gray-600">{t.yearsExperience}</div>
                  </div>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
                className="lg:w-1/2 relative"
              >
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img
                      src={about1}
                      alt="Design-Driven Development"
                      className="object-cover w-full h-full rounded-lg"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-100 rounded-full"></div>
              </motion.div>
            </motion.div>

            {/* Second block - Visual left, text right */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col lg:flex-row-reverse items-center gap-12"
            >
              <div className="lg:w-1/2">
                <div className="relative">
                  <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-100 rounded-full"></div>
                  <h3 className="text-2xl font-semibold relative z-10 mb-6">{t.trustTitle}</h3>
                </div>
                <p className="text-lg leading-relaxed mb-6">
                  {t.trustText}
                </p>
                <div className="border-l-4 border-blue-600 pl-4 py-2 italic text-gray-700">
                  "{t.trustQuote}"
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
                className="lg:w-1/2 relative"
              >
                <div className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 rounded-lg overflow-hidden relative flex items-center justify-center">
                  <img
                    src={about2}
                    alt="Building Lasting Partnerships"
                    className="object-cover w-full h-full rounded-lg"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-100 rounded-full"></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
  </motion.section>

      {/* Skills Section */}
  <motion.section
        ref={skillsRef}
  className={`py-20 px-4 bg-white dark:bg-black transition-opacity duration-1000 ${skillsVisible ? 'opacity-100' : 'opacity-0'}`}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black dark:text-white">{t.skillsTitle}</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              {t.skillsSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-gray-700">
                <div className="h-60 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-5xl font-bold">
                  {skill.image ? (
                    <img
                      src={skill.image}
                      alt={skill.name}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    '💻'
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-black dark:text-white">{skill.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">{skill.role}</p>
                  <p className="text-gray-700 dark:text-gray-300 mt-2">{skill.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
  </motion.section>

      
      {/* CTA Section */}
      <motion.section
        className="py-20 px-4 bg-blue-600 text-white"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.ctaTitle}</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {t.ctaText}
          </p>
          <button
            className="bg-white text-blue-600 px-8 py-4 rounded-md font-semibold text-lg hover:bg-gray-100 transition-colors duration-300"
            onClick={() => navigate("/contact")}
          >
            {t.ctaButton}
          </button>
        </div>
  </motion.section>
    </div>
  );
}

export default AboutUs;