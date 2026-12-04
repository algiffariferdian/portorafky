import { motion } from "motion/react"
import { useTheme } from "../context/ThemeContext"
import { useLanguage } from "../context/LanguageContext"
import { translations } from "../utils/translations"

const Footer = () => {
  const { isDarkMode } = useTheme()
  const { currentLanguage } = useLanguage()
  const t = translations[currentLanguage]

  const themeClasses = {
    bg: isDarkMode ? "bg-gray-950" : "bg-gray-50",
    text: isDarkMode ? "text-gray-400" : "text-gray-600",
    border: isDarkMode ? "border-gray-800" : "border-gray-200",
  }

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className={`py-6 px-4 border-t ${themeClasses.border} ${themeClasses.bg} text-center transition-colors duration-500`}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center">
        <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-2 mb-4">
          <img src={`${import.meta.env.BASE_URL}icon.png`} alt="" className="h-7 w-7 object-contain" />{" "}
          <span className={`text-lg ml-1 ${isDarkMode ? "text-gray-200" : "text-gray-900"}`}>
            Rafky Ferdian Algiffari
          </span>
        </motion.div>

        <p className={`text-sm ${themeClasses.text}`}>
          &copy; {new Date().getFullYear()} Rafky Ferdian Algiffari. {t.allRightsReserved}
        </p>
      </div>
    </motion.footer>
  )
}

export default Footer
