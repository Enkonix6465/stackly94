import React, { useState, useEffect } from "react";

// Translations object for multi-language support
const translations = {
  en: {
    title: "Freelance Success: Finding Your Niche",
    intro: "Discover how to identify your strengths and carve out a profitable niche in the freelance market.",
    sections: [
      {
        heading: "1. Assess Your Skills & Passions",
        content: "List your strongest skills and what you enjoy most. Your niche should align with both expertise and enthusiasm."
      },
      {
        heading: "2. Research Market Demand",
        content: "Explore which services are in high demand. Use job boards, freelance platforms, and social media to spot trends."
      },
      {
        heading: "3. Analyze the Competition",
        content: "Study successful freelancers in your target niche. Identify gaps or underserved areas you can fill."
      },
      {
        heading: "4. Define Your Unique Value Proposition",
        content: "Clarify what sets you apart—specialized skills, unique process, or personal story. Communicate this clearly in your portfolio and pitches."
      },
      {
        heading: "5. Test & Refine Your Niche",
        content: "Start with small projects and gather feedback. Refine your offerings based on client needs and your own growth."
      },
      {
        heading: "6. Build Authority & Visibility",
        content: "Share case studies, write blog posts, and engage in communities to establish yourself as an expert in your niche."
      }
    ],
    cta: "Ready to find your freelance niche? Start exploring today!"
  },
  ar: {
    title: "نجاح العمل الحر: إيجاد تخصصك",
    intro: "اكتشف كيف تحدد نقاط قوتك وتخلق مكانة مربحة في سوق العمل الحر.",
    sections: [
      { heading: "١. قيّم مهاراتك وشغفك", content: "اكتب أقوى مهاراتك وما تستمتع به أكثر. يجب أن يتوافق تخصصك مع الخبرة والحماس." },
      { heading: "٢. ابحث عن الطلب في السوق", content: "استكشف الخدمات الأكثر طلبًا. استخدم منصات العمل الحر ووسائل التواصل الاجتماعي لرصد الاتجاهات." },
      { heading: "٣. حلل المنافسة", content: "ادرس المستقلين الناجحين في تخصصك المستهدف. حدد الثغرات أو المجالات غير المخدومة التي يمكنك سدها." },
      { heading: "٤. حدد عرض القيمة الفريد الخاص بك", content: "وضح ما يميزك—مهارات متخصصة، عملية فريدة، أو قصة شخصية. قدم ذلك بوضوح في محفظتك وعروضك." },
      { heading: "٥. اختبر وطور تخصصك", content: "ابدأ بمشاريع صغيرة واجمع التعليقات. طور عروضك بناءً على احتياجات العملاء ونموك الشخصي." },
      { heading: "٦. ابنِ سلطة وظهور", content: "شارك دراسات الحالة، اكتب تدوينات، وشارك في المجتمعات لتثبت نفسك كخبير في تخصصك." }
    ],
    cta: "جاهز لإيجاد تخصصك في العمل الحر؟ ابدأ الاستكشاف اليوم!"
  },
  he: {
    title: "הצלחה כעצמאי: מציאת הנישה שלך",
    intro: "למד כיצד לזהות את נקודות החוזק שלך ולחפש נישה רווחית בשוק העצמאים.",
    sections: [
      { heading: "1. הערך את הכישורים והתשוקות שלך", content: "רשום את הכישורים החזקים ביותר שלך ומה שאתה הכי אוהב. הנישה שלך צריכה להתאים למומחיות ולתשוקה." },
      { heading: "2. חקור את הביקוש בשוק", content: "בדוק אילו שירותים מבוקשים. השתמש בלוחות דרושים, פלטפורמות פרילנסרים ורשתות חברתיות לזיהוי מגמות." },
      { heading: "3. נתח את התחרות", content: "למד פרילנסרים מצליחים בנישה שלך. זהה פערים או תחומים לא מטופלים שתוכל למלא." },
      { heading: "4. הגדר את הצעת הערך הייחודית שלך", content: "הבהר מה מייחד אותך—כישורים מיוחדים, תהליך ייחודי או סיפור אישי. הצג זאת בבירור בתיק העבודות ובהצעות שלך." },
      { heading: "5. בדוק ושפר את הנישה שלך", content: "התחל בפרויקטים קטנים ואסוף משוב. שפר את ההצעות שלך לפי צרכי הלקוחות וההתפתחות האישית שלך." },
      { heading: "6. בנה סמכות ונראות", content: "שתף סיפורי מקרה, כתוב פוסטים והשתתף בקהילות כדי לבסס את עצמך כמומחה בנישה שלך." }
    ],
    cta: "מוכן למצוא את הנישה שלך כעצמאי? התחל לחקור היום!"
  }
};

const Blog2 = () => {
  const [language, setLanguage] = useState('en');
  const darkMode = document.documentElement.classList.contains('dark');
  const t = translations[language];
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
  return (
    <div className={darkMode ? "min-h-screen bg-gray-900 text-white" : "min-h-screen bg-gray-50 text-gray-800"}>
      <section className={darkMode ? "py-10 px-4 bg-gray-800" : "py-10 px-4 bg-gray-100"}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">{t.title}</h2>
          <p className="mb-6 text-lg">{t.intro}</p>
          <ul className="space-y-6">
            {t.sections.map((section, idx) => (
              <li key={idx}>
                <h3 className="text-xl font-semibold mb-2">{section.heading}</h3>
                <p>{section.content}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={darkMode ? "py-10 px-4 bg-gray-900" : "py-10 px-4 bg-white"}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">{t.cta}</h2>
        </div>
      </section>
    </div>
  );
};

export default Blog2;