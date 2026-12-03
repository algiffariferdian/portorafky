import { motion } from "motion/react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../utils/translations";
import { PROFESSIONAL_EXPERIENCE } from "../../utils/data";

const CareerSection = () => {
  const { isDarkMode } = useTheme();
  const { currentLanguage } = useLanguage();
  const t = translations[currentLanguage];
  const muted = isDarkMode ? "text-gray-400" : "text-gray-600";
  const card = isDarkMode
    ? "border-gray-800 bg-gray-900"
    : "border-gray-200 bg-white";

  return (
    <section
      id="experience"
      className={`scroll-mt-24 px-4 pb-6 pt-6 md:pb-8 md:pt-8 ${isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            {t.experienceTitle}
          </h2>
          <p className={`mt-4 text-justify leading-7 ${muted}`}>
            {t.experienceIntro}
          </p>
        </header>

        <h3 className="mb-5 text-2xl font-semibold">{t.workExperience}</h3>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {PROFESSIONAL_EXPERIENCE.map((entry, index) => {
            const title =
              typeof entry.title === "string"
                ? entry.title
                : entry.title?.[currentLanguage] ?? "";
            const description =
              typeof entry.description === "string"
                ? entry.description
                : entry.description?.[currentLanguage] ?? "";
            const period =
              typeof entry.period === "string"
                ? entry.period
                : entry.period?.[currentLanguage] ?? "";
            const location =
              typeof entry.location === "string"
                ? entry.location
                : entry.location?.[currentLanguage] ?? "";

            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
                className={`overflow-hidden rounded-lg border ${card}`}
              >
                <img
                  src={entry.evidenceImage}
                  alt={`${title} — ${t.evidenceImageAlt}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="p-5">
                  <h4 className="text-lg font-semibold leading-snug">{title}</h4>
                  <p className="mt-1 font-medium text-blue-500">
                    {entry.company}
                  </p>
                  <p className={`mt-2 text-sm ${muted}`}>
                    {period}
                    {location && ` · ${location}`}
                  </p>
                  {description && (
                    <p className={`mt-3 text-justify text-sm leading-6 ${muted}`}>
                      {description}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CareerSection;
