import contact from "../images/contact.mp4";
import map from "../images/map.jpg";
import { useState, useEffect } from "react";

const translations = {
  en: {
    heroTitle: "Get In Touch with US",
    heroDesc: "Friendly and welcoming, used by brands like Unbounce to make visitors feel valued and at ease.",
    formTitle: "Get In Touch With Us",
    name: "Name",
    email: "Email",
    phone: "Phone",
    company: "Company",
    subject: "Subject",
    message: "Message",
    send: "Send Message",
    contactInfo: "Contact Information",
    phoneLabel: "Phone",
    phoneValue: "+1 (555) 123-4567",
    phoneTime: "Mon-Fri, 9am-6pm EST",
    emailLabel: "Email",
    emailValue: "contact@yourcompany.com",
    emailTime: "Response within 24 hours",
    locationLabel: "Location",
    locationValue: "123 Event Plaza, Suite 456",
    locationTime: "New York, NY 10001",
    faqsTitle: "AI Tools FAQs",
    mapTitle: "Find Us On The Map",
    faqs: [
      {
        q: "What are AI tools and how can they help my business?",
        a: "AI tools use artificial intelligence to automate tasks, analyze data, and provide insights, helping businesses improve efficiency, decision-making, and customer experience.",
      },
      {
        q: "Are AI tools secure and compliant?",
        a: "Yes, our AI tools are built with robust security and compliance features to protect your data and meet industry standards.",
      },
      {
        q: "Do I need technical expertise to use AI tools?",
        a: "No, our AI tools are designed for ease of use, with intuitive interfaces and support resources for all skill levels.",
      },
      {
        q: "Can AI tools be customized for my business needs?",
        a: "Absolutely! We offer customization options to tailor AI solutions to your specific requirements and goals.",
      },
      {
        q: "What support is available for AI tools?",
        a: "Our team provides comprehensive support, including onboarding, troubleshooting, and ongoing guidance to ensure your success with AI tools.",
      },
    ],
  },
  ar: {
    heroTitle: "تواصل معنا",
    heroDesc: "ودود ومرحّب، تستخدمه العلامات التجارية لجعل الزوار يشعرون بالتقدير والراحة.",
    formTitle: "تواصل معنا",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    company: "الشركة",
    subject: "الموضوع",
    message: "الرسالة",
    send: "إرسال الرسالة",
    contactInfo: "معلومات التواصل",
    phoneLabel: "الهاتف",
    phoneValue: "+1 (555) 123-4567",
    phoneTime: "الاثنين-الجمعة، 9ص-6م بتوقيت شرق أمريكا",
    emailLabel: "البريد الإلكتروني",
    emailValue: "contact@yourcompany.com",
    emailTime: "الرد خلال 24 ساعة",
    locationLabel: "الموقع",
    locationValue: "123 Event Plaza، جناح 456",
    locationTime: "نيويورك، NY 10001",
    faqsTitle: "أسئلة شائعة حول أدوات الذكاء الاصطناعي",
    mapTitle: "اعثر علينا على الخريطة",
    faqs: [
      {
        q: "ما هي أدوات الذكاء الاصطناعي وكيف تساعد عملي؟",
        a: "تستخدم أدوات الذكاء الاصطناعي الأتمتة وتحليل البيانات وتقديم الرؤى لتحسين الكفاءة واتخاذ القرار وتجربة العملاء.",
      },
      {
        q: "هل أدوات الذكاء الاصطناعي آمنة ومتوافقة؟",
        a: "نعم، أدواتنا مبنية بميزات أمان وامتثال قوية لحماية بياناتك وتلبية المعايير.",
      },
      {
        q: "هل أحتاج خبرة تقنية لاستخدام أدوات الذكاء الاصطناعي؟",
        a: "لا، أدواتنا سهلة الاستخدام مع واجهات بسيطة ودعم لجميع المستويات.",
      },
      {
        q: "هل يمكن تخصيص أدوات الذكاء الاصطناعي لاحتياجات عملي؟",
        a: "بالتأكيد! نقدم خيارات تخصيص لتناسب متطلباتك وأهدافك.",
      },
      {
        q: "ما الدعم المتوفر لأدوات الذكاء الاصطناعي؟",
        a: "فريقنا يقدم دعم شامل، من التدريب إلى الحلول والمساعدة المستمرة لضمان نجاحك.",
      },
    ],
  },
  he: {
    heroTitle: "צור קשר איתנו",
    heroDesc: "ידידותי ומזמין, בשימוש מותגים מובילים כדי לגרום למבקרים להרגיש מוערכים ובנוח.",
    formTitle: "צור קשר איתנו",
    name: "שם",
    email: "אימייל",
    phone: "טלפון",
    company: "חברה",
    subject: "נושא",
    message: "הודעה",
    send: "שלח הודעה",
    contactInfo: "פרטי קשר",
    phoneLabel: "טלפון",
    phoneValue: "+1 (555) 123-4567",
    phoneTime: "ב'-ו', 9:00-18:00 שעון ניו-יורק",
    emailLabel: "אימייל",
    emailValue: "contact@yourcompany.com",
    emailTime: "תגובה תוך 24 שעות",
    locationLabel: "מיקום",
    locationValue: "123 Event Plaza, Suite 456",
    locationTime: "ניו יורק, NY 10001",
    faqsTitle: "שאלות נפוצות על כלי AI",
    mapTitle: "מצאו אותנו על המפה",
    faqs: [
      {
        q: "מהם כלי AI וכיצד הם יכולים לעזור לעסק שלי?",
        a: "כלי AI משתמשים בבינה מלאכותית לאוטומציה, ניתוח נתונים ומתן תובנות לשיפור יעילות, קבלת החלטות וחווית לקוח.",
      },
      {
        q: "האם כלי AI מאובטחים ועומדים בתקנים?",
        a: "כן, הכלים שלנו כוללים אבטחה ועמידה בתקנים כדי להגן על הנתונים שלך.",
      },
      {
        q: "האם צריך ידע טכני כדי להשתמש בכלי AI?",
        a: "לא, הכלים שלנו פשוטים לשימוש עם ממשק ידידותי ותמיכה לכל הרמות.",
      },
      {
        q: "האם ניתן להתאים אישית את כלי ה-AI לצרכים שלי؟",
        a: "בהחלט! אנו מציעים התאמה אישית לפי דרישותיך ומטרותיך.",
      },
      {
        q: "איזה תמיכה זמינה לכלי AI؟",
        a: "הצוות שלנו מספק תמיכה מלאה, כולל הדרכה, פתרון בעיות וליווי מתמשך להצלחה שלך.",
      },
    ],
  },
};

function ContactUs() {
  const [openFaq, setOpenFaq] = useState(null);
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
  const t = translations[language] || translations["en"];

  useEffect(() => {
    // Listen for language changes from header
    const syncLanguage = () => {
      const lang = localStorage.getItem("language") || "en";
      setLanguage(lang);
      document.documentElement.dir = (lang === "ar" || lang === "he") ? "rtl" : "ltr";
    };
    window.addEventListener("storage", syncLanguage);

    // Also listen for custom event from header (for immediate update)
    const customLangChange = (e) => {
      const lang = e.detail || localStorage.getItem("language") || "en";
      setLanguage(lang);
      document.documentElement.dir = (lang === "ar" || lang === "he") ? "rtl" : "ltr";
    };
    window.addEventListener("languageChange", customLangChange);

    // Initial sync
    syncLanguage();

    return () => {
      window.removeEventListener("storage", syncLanguage);
      window.removeEventListener("languageChange", customLangChange);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden mt-0">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src={contact}
          autoPlay
          loop
          muted
        />
        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-10 h-full">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg text-center">
            {t.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto text-center">
            {t.heroDesc}
          </p>
        </div>
      </section>
     <section className="py-20 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50"></div>
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-slate-100">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
              Let's Create Something Amazing
            </h2>
            <p className="text-slate-600 mb-8">
              Ready to bring your ideas to life? Get in touch and let's discuss your project.
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Project Type
                </label>
                <select className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">
                  <option>Website Design</option>
                  <option>Web Development</option>
                  <option>Brand Identity</option>
                  <option>UI/UX Design</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="lg:pl-12">
            <span className="text-blue-600 font-semibold tracking-wide uppercase">
              Get In Touch
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mt-4 mb-6">
              Let's Start Your Next Project
            </h2>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed">
              I'm always excited to hear about new projects and opportunities. 
              Whether you need a complete redesign or technical expertise, 
              let's make something incredible together.
            </p>

            <div className="space-y-8">
              <div className="flex items-start group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-blue-600 transition-colors duration-300">
                  <span className="text-blue-600 group-hover:text-white text-xl">📧</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">Email</h3>
                  <p className="text-slate-600">hello@portfolio.com</p>
                  <p className="text-slate-500 text-sm">Typically replies within 2 hours</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-purple-600 transition-colors duration-300">
                  <span className="text-purple-600 group-hover:text-white text-xl">💬</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">Messaging</h3>
                  <p className="text-slate-600">+1 (555) 123-4567</p>
                  <p className="text-slate-500 text-sm">Available for quick calls</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-green-600 transition-colors duration-300">
                  <span className="text-green-600 group-hover:text-white text-xl">📍</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">Location</h3>
                  <p className="text-slate-600">Remote Worldwide</p>
                  <p className="text-slate-500 text-sm">Available for global projects</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-12 pt-8 border-t border-slate-200">
              <p className="text-slate-600 mb-4">Follow for updates</p>
              <div className="flex space-x-4">
                {['Twitter', 'LinkedIn', 'Dribbble', 'GitHub'].map((platform, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all duration-300"
                  >
                    {platform.charAt(0)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
      <section className="w-full py-16 px-0 bg-white dark:bg-black">
        <div className="w-full">
          <h2 className="text-3xl font-bold text-[#2874f0] mb-8 text-center">
            {t.mapTitle}
          </h2>
          <div className="rounded-2xl overflow-hidden shadow-xl border border-[#2874f0] dark:border-[#2874f0] w-full">
            <img
              src={map}
              alt="Company Location Map"
              className="w-full h-[400px] object-cover rounded-2xl shadow-xl border border-[#2874f0] dark:border-[#2874f0]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;