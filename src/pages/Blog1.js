import React, { useState, useEffect } from "react";

// Translations object for multi-language support
const translations = {
  en: {
    title: "How to Build a Standout Portfolio Website",
    intro: "A great portfolio website showcases your skills, personality, and best work. Here’s how to create one that gets you noticed:",
    sections: [
      {
        heading: "1. Define Your Purpose & Audience",
        content: "Clarify your goals and who you want to attract (clients, employers, collaborators). Tailor your site’s design and messaging to their needs."
      },
      {
        heading: "2. Showcase Your Best Work",
        content: "Select projects that highlight your strengths and versatility. Include case studies, visuals, and concise descriptions to tell the story behind each project."
      },
      {
        heading: "3. Craft a Memorable Visual Identity",
        content: "Use consistent colors, fonts, and imagery that reflect your brand. A clean, modern design helps your work stand out."
      },
      {
        heading: "4. Make Navigation Simple & Intuitive",
        content: "Organize your site so visitors can easily find your portfolio, about page, contact info, and blog. Use clear menus and calls to action."
      },
      {
        heading: "5. Optimize for Mobile & SEO",
        content: "Ensure your site looks great on all devices and loads quickly. Use relevant keywords and meta tags to improve search visibility."
      },
      {
        heading: "6. Add Personality & Authenticity",
        content: "Share your story, values, and process. Authenticity builds trust and helps you connect with your audience."
      },
      {
        heading: "7. Keep It Updated",
        content: "Regularly add new projects, blog posts, and testimonials to keep your site fresh and relevant."
      }
    ],
    cta: "Ready to build your standout portfolio? Start today!"
  },
  ar: {
    title: "كيفية بناء موقع محفظة متميز",
    intro: "موقع المحفظة الرائع يعرض مهاراتك وشخصيتك وأفضل أعمالك. إليك كيفية إنشاء موقع يجذب الانتباه:",
    sections: [
      { heading: "١. حدد هدفك وجمهورك", content: "حدد أهدافك ومن تريد جذبهم (عملاء، أصحاب عمل، متعاونين). صمم الموقع ورسائله بما يناسب احتياجاتهم." },
      { heading: "٢. اعرض أفضل أعمالك", content: "اختر مشاريع تبرز نقاط قوتك وتنوعك. أضف دراسات حالة، صور، ووصف مختصر لكل مشروع." },
      { heading: "٣. أنشئ هوية بصرية مميزة", content: "استخدم ألوان وخطوط وصور متناسقة تعكس علامتك. التصميم النظيف والحديث يبرز أعمالك." },
      { heading: "٤. اجعل التنقل بسيطًا وسهلًا", content: "نظم الموقع بحيث يجد الزائرون المحفظة، صفحة التعريف، معلومات التواصل والمدونة بسهولة. استخدم قوائم واضحة وعبارات تحفيزية." },
      { heading: "٥. حسن الموقع للجوال والسيو", content: "تأكد أن الموقع يبدو رائعًا على جميع الأجهزة ويعمل بسرعة. استخدم كلمات مفتاحية وعلامات وصفية لتحسين الظهور في البحث." },
      { heading: "٦. أضف شخصيتك وصدقك", content: "شارك قصتك وقيمك وطريقتك في العمل. الأصالة تبني الثقة وتساعدك على التواصل مع الجمهور." },
      { heading: "٧. حافظ على تحديث الموقع", content: "أضف مشاريع جديدة، تدوينات، وشهادات العملاء باستمرار ليبقى الموقع حديثًا وملائمًا." }
    ],
    cta: "جاهز لبناء محفظتك المتميزة؟ ابدأ اليوم!"
  },
  he: {
    title: "כיצד לבנות אתר תיק עבודות בולט",
    intro: "אתר תיק עבודות מצוין מציג את הכישורים, האישיות והעבודות הטובות ביותר שלך. כך תיצור אתר שיבלוט:",
    sections: [
      { heading: "1. הגדר מטרה וקהל יעד", content: "הגדר את מטרותיך ואת מי שתרצה למשוך (לקוחות, מעסיקים, שותפים). התאם את העיצוב והמסרים לצרכיהם." },
      { heading: "2. הצג את העבודות הטובות ביותר שלך", content: "בחר פרויקטים שמדגישים את החוזקות והמגוון שלך. הוסף סיפורי מקרה, תמונות ותיאורים תמציתיים לכל פרויקט." },
      { heading: "3. צור זהות חזותית בלתי נשכחת", content: "השתמש בצבעים, גופנים ודימויים עקביים שמשקפים את המותג שלך. עיצוב נקי ומודרני מדגיש את העבודות שלך." },
      { heading: "4. הפוך את הניווט לפשוט ואינטואיטיבי", content: "ארגן את האתר כך שמבקרים ימצאו בקלות את התיק, עמוד אודות, פרטי קשר ובלוג. השתמש בתפריטים ברורים וקריאות לפעולה." },
      { heading: "5. בצע אופטימיזציה לנייד ו-SEO", content: "וודא שהאתר נראה מצוין בכל המכשירים ונטען במהירות. השתמש במילות מפתח ותגיות מתאימות לשיפור הנראות בחיפוש." },
      { heading: "6. הוסף אישיות ואותנטיות", content: "שתף את הסיפור, הערכים והתהליך שלך. אותנטיות יוצרת אמון ומחברת אותך לקהל." },
      { heading: "7. שמור על עדכניות", content: "הוסף פרויקטים חדשים, פוסטים ועדויות לקוחות כדי לשמור על האתר רענן ורלוונטי." }
    ],
    cta: "מוכן לבנות תיק עבודות בולט? התחל היום!"
  }
};

const Blog1 = () => {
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

export default Blog1;