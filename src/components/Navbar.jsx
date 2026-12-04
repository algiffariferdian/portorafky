import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Menu, X, Languages } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../utils/translations";

const Navbar = () => {
  const { isDarkMode, setTheme } = useTheme();
  const { currentLanguage, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const t = translations[currentLanguage];

  const ScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { key: "home", label: t.home },
    { key: "experience", label: t.experience },
    { key: "work", label: t.work },
    { key: "contact", label: t.contact },
  ];

  return (
    <motion.nav
      aria-label={currentLanguage === "id" ? "Navigasi utama" : "Main navigation"}
      style={{ opacity: 1 }}
      className={`fixed top-0 w-full z-50 px-3 py-4 sm:px-6 ${
        isDarkMode ? "bg-gray-950/80" : "bg-gray-50/80"
      } backdrop-blur-md border-b ${
        isDarkMode ? "border-gray-800" : "border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.a
          href="#home"
          aria-label="Rafky Ferdian Algiffari, home"
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2"
        >
          <img src={`${import.meta.env.BASE_URL}icon.png`} alt="" className="h-6 w-6 object-contain sm:h-7 sm:w-7" />{" "}
          <span
            className={`whitespace-nowrap text-sm sm:ml-1 sm:text-lg ${
              isDarkMode ? "text-gray-200" : "text-gray-900"
            }`}
          >
            Rafky Ferdian Algiffari
          </span>
        </motion.a>
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <motion.button
              key={item.key}
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => ScrollToSection(item.key)}
              className={`text-sm uppercase tracking-wider transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {item.label}
            </motion.button>
          ))}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLanguage}
            className={`p-2 rounded-full transition-colors flex items-center gap-2 ${
              isDarkMode
                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
            }`}
            title={
              currentLanguage === "en"
                ? "Switch to Indonesian"
                : "Beralih ke Bahasa Inggris"
            }
            aria-label={
              currentLanguage === "en"
                ? "Switch language to Indonesian"
                : "Ganti bahasa ke Inggris"
            }
          >
            <Languages size={18} />
            <span className="text-xs font-medium uppercase">
              {currentLanguage}
            </span>
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(isDarkMode ? "light" : "dark")}
            aria-label={isDarkMode ? t.lightMode : t.darkMode}
            aria-pressed={isDarkMode}
            className={`p-2 rounded-full transition-colors ${
              isDarkMode
                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
            }`}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        </div>
        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center space-x-2 sm:space-x-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLanguage}
            aria-label={
              currentLanguage === "en"
                ? "Switch language to Indonesian"
                : "Ganti bahasa ke Inggris"
            }
            className={`p-2 rounded-full transition-colors flex items-center gap-1 ${
              isDarkMode
                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
            }`}
          >
            <Languages size={16} />
            <span className="text-xs font-medium uppercase">
              {currentLanguage}
            </span>
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(isDarkMode ? "light" : "dark")}
            aria-label={isDarkMode ? t.lightMode : t.darkMode}
            aria-pressed={isDarkMode}
            className={`p-2 rounded-full transition-colors ${
              isDarkMode
                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
            }`}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className={`p-2 rounded-full transition-colors ${
              isDarkMode
                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
            }`}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`lg:hidden mt-4 p-4 rounded-lg ${
              isDarkMode ? "bg-gray-900" : "bg-white"
            } border ${isDarkMode ? "border-gray-800" : "border-gray-200"}`}
          >
            {navItems.map((item) => (
              <motion.button
                key={item.key}
                type="button"
                whileHover={{ x: 5 }}
                onClick={() => ScrollToSection(item.key)}
                className={`block w-full text-left py-2 text-sm uppercase tracking-wider transition-colors ${
                  isDarkMode
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
