import { Sun, Moon } from "lucide-react";
export const ThemeToggle = ({ isDarkMode, onToggle }) => (
  <div className="bg-[#f4f7fd] dark:bg-[#20212c] rounded-md p-4 flex justify-center items-center gap-6 mb-4">
    <Sun size={20} className="text-[#828fa3]" />
    <button
      onClick={onToggle}
      className="w-10 h-5 bg-[#635fc7] rounded-full relative p-1 transition-colors"
    >
      <div
        className={`w-3 h-3 bg-white rounded-full transition-all duration-200 ${isDarkMode ? "translate-x-5" : "translate-x-0"}`}
      />
    </button>
    <Moon size={20} className="text-[#828fa3]" />
  </div>
);
