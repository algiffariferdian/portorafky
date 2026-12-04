import { motion } from "motion/react";
import { Download, Mail } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../utils/translations";
import { SOCIAL_LINK } from "../../utils/data";

const HeroSection = () => {
  const { isDarkMode } = useTheme();
  const { currentLanguage } = useLanguage();
  const t = translations[currentLanguage];
  const border = isDarkMode ? "border-gray-800" : "border-gray-200";
  const muted = isDarkMode ? "text-gray-400" : "text-gray-600";

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className={`flex min-h-svh items-center px-4 pb-4 pt-[72px] sm:pb-5 sm:pt-[72px] lg:px-5 lg:pb-6 lg:pt-[84px] ${isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-3 sm:gap-5 lg:translate-x-2 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <h1 className="text-2xl font-semibold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
            <span className="block">{t.heroTitleLead}</span>
            <span className="block text-blue-500">{t.heroTitleAccent}</span>
            {t.heroTitleEnd && <span className="block">{t.heroTitleEnd}</span>}
          </h1>
          <p className={`mx-auto mt-3 max-w-xl text-justify text-sm leading-5 sm:mt-4 sm:text-lg sm:leading-7 lg:mx-0 lg:mt-5 lg:text-base xl:text-lg ${muted}`}>
            {t.heroIntro}
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-5 lg:mt-7 lg:gap-3 lg:justify-start">
            <a
              href={`${import.meta.env.BASE_URL}CV_Rafky%20Ferdian%20Algiffari.pdf`}
              download="CV_Rafky_Ferdian_Algiffari.pdf"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700 sm:px-4 sm:py-2.5 sm:text-base lg:px-5 lg:py-3"
            >
              {t.curriculumVitae}
              <Download size={17} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className={`inline-flex items-center gap-2 rounded-md border ${border} px-3 py-2 text-sm font-medium transition hover:border-blue-500 hover:text-blue-500 sm:px-4 sm:py-2.5 sm:text-base lg:px-5 lg:py-3`}
            >
              <Mail size={17} aria-hidden="true" />
              {t.getInTouch}
            </button>
          </div>

          <div className="mt-2 flex justify-center sm:mt-3 lg:mt-6 lg:justify-start">
            {SOCIAL_LINK.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 py-2 ${muted} transition hover:text-blue-500`}
                aria-label={social.name}
              >
                <social.icon size={18} aria-hidden="true" />
                <span className="text-sm">{social.name}</span>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="order-1 mx-auto w-[clamp(96px,28vw,120px)] lg:order-2 lg:mx-0 lg:w-full lg:justify-self-end"
          style={{ maxWidth: "min(440px, calc(75svh - 100px))" }}
        >
          <img
            src={`${import.meta.env.BASE_URL}Pass%20Foto.jpeg`}
            alt={currentLanguage === "id" ? "Foto Rafky Ferdian Algiffari" : "Portrait of Rafky Ferdian Algiffari"}
            fetchPriority="high"
            className="aspect-[3/4] w-full rounded-xl border border-black/10 object-cover"
          />
        </motion.figure>
      </div>
    </section>
  );
};

export default HeroSection;
