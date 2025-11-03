import React, { useState, useEffect } from "react";

// Translations object for multi-language support
const translations = {
  en: {
    title: "Client Communication: Keys to Long-Term Relationships",
    intro: "Master the art of clear, professional communication to keep clients coming back.",
    sections: [
      {
        heading: "1. Set Expectations Early",
        content: "Discuss project scope, timelines, and deliverables upfront. Clear agreements prevent misunderstandings."
      },
      {
        heading: "2. Communicate Regularly",
        content: "Provide updates at key milestones and respond promptly to questions. Consistent communication builds trust."
      },
      {
        heading: "3. Listen Actively",
        content: "Pay attention to client feedback and concerns. Show empathy and a willingness to adapt."
      },
      {
        heading: "4. Be Transparent & Honest",
        content: "Share progress, challenges, and solutions openly. Honesty strengthens your professional reputation."
      },
      {
        heading: "5. Document Everything",
        content: "Keep records of agreements, feedback, and changes. Documentation protects both you and your client."
      },
      {
        heading: "6. Show Appreciation",
        content: "Thank clients for their business and feedback. Small gestures of gratitude foster loyalty."
      }
    ],
    cta: "Ready to build lasting client relationships? Start communicating better today!"
  },
  ar: {
    title: "تواصل العملاء: مفاتيح العلاقات طويلة الأمد",
    intro: "أتقن فن التواصل الواضح والمهني للحفاظ على عودة العملاء.",
    sections: [
      { heading: "١. حدد التوقعات مبكرًا", content: "ناقش نطاق المشروع والجداول الزمنية والمخرجات من البداية. الاتفاقات الواضحة تمنع سوء الفهم." },
      { heading: "٢. تواصل بانتظام", content: "قدم تحديثات في المراحل الرئيسية واستجب بسرعة للأسئلة. التواصل المستمر يبني الثقة." },
      { heading: "٣. استمع بنشاط", content: "انتبه لملاحظات واهتمامات العميل. أظهر التعاطف والاستعداد للتكيف." },
      { heading: "٤. كن شفافًا وصادقًا", content: "شارك التقدم والتحديات والحلول بصراحة. الصدق يعزز سمعتك المهنية." },
      { heading: "٥. وثق كل شيء", content: "احتفظ بسجلات الاتفاقات والملاحظات والتغييرات. التوثيق يحميك أنت والعميل." },
      { heading: "٦. أظهر التقدير", content: "اشكر العملاء على أعمالهم وملاحظاتهم. الإيماءات الصغيرة تعزز الولاء." }
    ],
    cta: "جاهز لبناء علاقات طويلة الأمد مع العملاء؟ ابدأ التواصل بشكل أفضل اليوم!"
  },
  he: {
    title: "תקשורת עם לקוחות: מפתחות למערכות יחסים ארוכות טווח",
    intro: "שלט באמנות התקשורת הברורה והמקצועית כדי לשמור על לקוחות חוזרים.",
    sections: [
      { heading: "1. קבע ציפיות מוקדם", content: "דון בהיקף הפרויקט, לוחות זמנים ותוצרים מראש. הסכמות ברורות מונעות אי הבנות." },
      { heading: "2. תקשר באופן קבוע", content: "ספק עדכונים בשלבים חשובים וענה במהירות לשאלות. תקשורת עקבית בונה אמון." },
      { heading: "3. הקשב באופן פעיל", content: "שים לב למשוב ולדאגות הלקוח. הפגן אמפתיה ונכונות להסתגל." },
      { heading: "4. היה שקוף וכנה", content: "שתף התקדמות, אתגרים ופתרונות בגלוי. כנות מחזקת את המוניטין המקצועי שלך." },
      { heading: "5. תעד הכל", content: "שמור תיעוד של הסכמות, משוב ושינויים. תיעוד מגן עליך ועל הלקוח." },
      { heading: "6. הפגן הערכה", content: "הודה ללקוחות על העסק והמשוב שלהם. מחוות קטנות של תודה מעודדות נאמנות." }
    ],
    cta: "מוכן לבנות מערכות יחסים ארוכות טווח עם לקוחות? התחל לתקשר טוב יותר היום!"
  }
};

const Blog3 = () => {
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
      {/* Section 1: Client Communication Insights */}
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

      {/* Section 2: Call to Action */}
      <section className={darkMode ? "py-10 px-4 bg-gray-900" : "py-10 px-4 bg-white"}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">{t.cta}</h2>
        </div>
      </section>
    </div>
  );
};

export default Blog3;