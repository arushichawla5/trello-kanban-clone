import { Columns, Plus, EyeOff, Sun, Moon } from "lucide-react";

export default function Sidebar({
  isVisible,
  boards,
  activeBoard,
  onSelect,
  onHide,
  isDarkMode,
  toggleTheme,
    onAddNewBoard,
}) {
  return (
    <aside
      className={`${isVisible ? "w-72" : "w-0"} transition-all duration-300 bg-white dark:bg-[#2b2c37] border-r border-[#e4ebfa] dark:border-[#3e3f4e] flex flex-col overflow-hidden`}
    >
      <div className="p-8 flex items-center gap-4 min-w-[280px]">
        <div className="flex gap-1">
          <div className="w-1.5 h-6 bg-[#635fc7] rounded-full" />
          <div className="w-1.5 h-6 bg-[#635fc7]/75 rounded-full" />
          <div className="w-1.5 h-6 bg-[#635fc7]/50 rounded-full" />
        </div>
        <h1 className="text-3xl font-bold text-black dark:text-white tracking-tight">
          kanban
        </h1>
      </div>

      <div className="flex-1 pr-6 min-w-[280px]">
        <p className="px-8 text-xs font-bold text-[#828fa3] tracking-[2.4px] mb-5 uppercase">
          All Boards ({boards.length})
        </p>
        <nav className="space-y-1">
          {boards.map((b) => (
  <button
    key={b.id}
    onClick={() => onSelect(b.id)}
    className={`w-full flex items-center gap-4 py-4 px-8 rounded-r-full font-bold transition-colors ${
      activeBoard === b.id
        ? "bg-[#635fc7] text-white"
        : "text-[#828fa3] hover:bg-[#635fc7]/10"
    }`}
  >
    {b.name}
  </button>
))}
          <button
            onClick={onAddNewBoard}
            className="w-full flex items-center gap-4 py-4 px-8 rounded-r-full font-bold text-[#635fc7] hover:bg-[#635fc7]/10"
          >
            <Plus size={20} /> + Create New Board
          </button>
        </nav>
      </div>

      <div className="px-6 mb-8 min-w-[280px]">
        <div className="bg-[#f4f7fd] dark:bg-[#20212c] rounded-md p-4 flex justify-center items-center gap-6 mb-4">
          <Sun size={18} className="text-[#828fa3]" />
          <button
            onClick={toggleTheme}
            className="w-10 h-5 bg-[#635fc7] rounded-full relative p-1 transition-colors"
          >
            <div
              className={`w-3 h-3 bg-white rounded-full transition-all ${isDarkMode ? "translate-x-5" : "translate-x-0"}`}
            />
          </button>
          <Moon size={18} className="text-[#828fa3]" />
        </div>
        <button
          onClick={onHide}
          className="flex items-center gap-4 font-bold text-[#828fa3] hover:text-[#635fc7] w-full p-2 rounded-lg transition-colors"
        >
          <EyeOff size={20} /> Hide Sidebar
        </button>
      </div>
    </aside>
  );
}
