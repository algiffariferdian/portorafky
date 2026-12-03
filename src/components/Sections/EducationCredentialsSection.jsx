import { useState } from "react";
import { motion } from "motion/react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../utils/translations";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
  TRAINING,
} from "../../utils/data";

const localized = (value, language) =>
  typeof value === "string" ? value : (value?.[language] ?? "");

const CredentialCard = ({ entry, index, language, t, isDarkMode }) => {
  const muted = isDarkMode ? "text-gray-400" : "text-gray-600";
  const card = isDarkMode
    ? "border-gray-800 bg-gray-900"
    : "border-gray-200 bg-white";
  const title = localized(entry.title, language);
  const description = localized(entry.description, language);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.06 }}
      className={`overflow-hidden rounded-lg border ${card} ${entry.horizontal ? "grid md:grid-cols-[minmax(0,1fr)_minmax(17rem,0.85fr)]" : ""}`}
    >
      <figure className={entry.horizontal ? "p-5 md:order-2 md:pl-0" : ""}>
        <img
          src={entry.evidenceImage}
          alt={`${title} — ${t.evidenceImageAlt}`}
          loading="lazy"
          decoding="async"
          className="aspect-video w-full object-cover"
        />
        <figcaption className={`px-5 pt-2 text-xs ${muted}`}>
          {t.evidenceCaption}
        </figcaption>
      </figure>
      <div className={`p-5 ${entry.horizontal ? "md:order-1 md:p-7" : "pt-3"}`}>
        <h4 className="text-lg font-semibold leading-snug">{title}</h4>
        {entry.provider && (
          <p className="mt-1 font-medium text-blue-500">
            {localized(entry.provider, language)}
          </p>
        )}
        {entry.issuer && (
          <p className="mt-1 font-medium text-blue-500">{entry.issuer}</p>
        )}
        {entry.period && (
          <p className={`mt-2 text-sm ${muted}`}>
            {localized(entry.period, language)}
          </p>
        )}
        {entry.detail && (
          <p className="mt-2 text-sm font-medium">
            {localized(entry.detail, language)}
          </p>
        )}
        {description && (
          <p className={`mt-3 text-justify text-sm leading-6 ${muted}`}>
            {description}
          </p>
        )}
      </div>
    </motion.article>
  );
};

const EducationCredentialsSection = () => {
  const [activeCredential, setActiveCredential] = useState("certification");
  const { isDarkMode } = useTheme();
  const { currentLanguage } = useLanguage();
  const t = translations[currentLanguage];
  const muted = isDarkMode ? "text-gray-400" : "text-gray-600";
  const rule = isDarkMode ? "border-gray-800" : "border-gray-200";
  const subtleBg = isDarkMode ? "bg-gray-950" : "bg-gray-50";

  const credentialTabs = [
    { id: "certification", label: t.certificationTitle, entries: CERTIFICATIONS },
    { id: "training", label: t.trainingTitle, entries: TRAINING },
    { id: "achievement", label: t.achievementTitle, entries: ACHIEVEMENTS },
  ];
  const selectedCredentials =
    credentialTabs.find((tab) => tab.id === activeCredential) ??
    credentialTabs[0];

  return (
    <>
      <section
        id="education"
        className={`scroll-mt-24 px-4 py-8 md:py-10 ${isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
      >
        <div className="mx-auto max-w-7xl">
          <header className="mb-6">
            <h2 className="text-2xl font-semibold">
              {t.educationLanguagesTitle}
            </h2>
            <p className={`mt-2 text-justify ${muted}`}>
              {t.educationLanguagesIntro}
            </p>
          </header>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(15rem,0.8fr)]">
          <section className={`border-t pt-5 ${rule}`}>
            <h3 className="mb-2 text-xl font-semibold">{t.educationTitle}</h3>
            <div>
              {EDUCATION.map((item) => (
                <article
                  key={item.institution}
                  className={`grid gap-2 border-t py-4 first:border-t-0 sm:grid-cols-[7.5rem_minmax(0,1fr)] ${rule}`}
                >
                  <p className="text-sm font-medium tabular-nums text-blue-500">
                    {item.period}
                  </p>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{item.institution}</h3>
                    <p className={`mt-1 text-justify text-sm leading-6 ${muted}`}>
                      {localized(item.qualification, currentLanguage)}
                      {item.detail &&
                        ` · ${localized(item.detail, currentLanguage)}`}
                    </p>
                    <p className={`mt-2 text-xs ${muted}`}>
                      {localized(item.location, currentLanguage)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className={`border-t pt-5 lg:border-l lg:pl-8 ${rule}`}>
            <h3 className="mb-2 text-xl font-semibold">{t.languagesTitle}</h3>
            <dl>
              {LANGUAGES.map((item) => (
                <div
                  key={item.name.en}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-t py-4 first:border-t-0 ${rule}`}
                >
                  <dt className="font-medium">
                    {localized(item.name, currentLanguage)}
                  </dt>
                  <dd className={`text-right text-sm ${muted}`}>
                    {localized(item.level, currentLanguage)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          </div>
        </div>
      </section>

      <section
        id="credentials"
        className={`scroll-mt-24 px-4 py-8 md:py-10 ${subtleBg} ${isDarkMode ? "text-white" : "text-gray-900"}`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">{t.credentialsTitle}</h2>
            <p className={`mt-2 text-justify ${muted}`}>{t.credentialsIntro}</p>
          </div>

          <div
            role="group"
            aria-label={t.credentialsTitle}
            className={`flex flex-wrap border-b ${rule}`}
          >
            {credentialTabs.map((tab) => {
              const isActive = tab.id === activeCredential;
              return (
                <button
                  key={tab.id}
                  id={`credential-tab-${tab.id}`}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="credential-panel"
                  onClick={() => setActiveCredential(tab.id)}
                  className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${isActive ? "border-blue-500 text-blue-500" : `border-transparent ${muted} hover:text-blue-500`}`}
                >
                  {tab.label}
                  <span
                    className={`rounded px-1.5 py-0.5 text-xs ${isActive ? "bg-blue-500/10" : "bg-gray-500/10"}`}
                  >
                    {tab.entries.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="credential-panel"
            aria-live="polite"
            aria-label={selectedCredentials.label}
            className="pt-6"
          >
            <div
              className={`grid gap-5 ${selectedCredentials.entries.length > 1 ? "md:grid-cols-2" : ""}`}
            >
              {selectedCredentials.entries.map((entry, index) => (
                <CredentialCard
                  key={entry.id}
                  entry={{
                    ...entry,
                    horizontal: selectedCredentials.entries.length === 1,
                  }}
                  index={index}
                  language={currentLanguage}
                  t={t}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EducationCredentialsSection;
