import { motion } from "motion/react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../utils/translations";
import { SKILLS_CATEGORY } from "../../utils/data";

const SkillSection = () => {
  const { isDarkMode } = useTheme();
  const { currentLanguage } = useLanguage();
  const t = translations[currentLanguage];
  const textSecondary = isDarkMode ? "text-gray-400" : "text-gray-600";
  const card = isDarkMode ? "bg-gray-950 border-gray-800" : "bg-white border-gray-200";
  const tag = isDarkMode
    ? "bg-blue-950/60 text-blue-200 border-blue-900"
    : "bg-blue-50 text-blue-800 border-blue-100";

  return (
    <section
      id="skills"
      className={`scroll-mt-24 px-4 pb-8 pt-3 md:pb-10 md:pt-4 ${isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">{t.mySkills}</h2>
          <p className={`mt-4 text-justify leading-7 ${textSecondary}`}>{t.skillsIntro}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SKILLS_CATEGORY.map((category, index) => (
            <motion.article
              key={category.key}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`rounded-lg border p-6 ${card}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <category.icon className="text-blue-500" size={24} aria-hidden="true" />
                <h3 className="text-lg font-semibold">{category.title[currentLanguage]}</h3>
              </div>
              <p className={`mb-5 min-h-14 text-justify text-sm leading-6 ${textSecondary}`}>
                {category.description[currentLanguage]}
              </p>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.en}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-medium ${tag}`}
                  >
                    {skill[currentLanguage]}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillSection;
