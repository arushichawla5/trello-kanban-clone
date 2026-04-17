
import { MoreVertical } from "lucide-react";

export const Header = ({ activeBoardData, onAddTask, hasColumns }) => (
  <header className="h-24 bg-white dark:bg-[#2b2c37] border-b border-[#e4ebfa] dark:border-[#3e3f4e] flex items-center justify-between px-8">

   <h2 className="text-xl font-bold">
  {activeBoardData?.name || " No Board Selected"}
</h2>

    <div className="flex items-center gap-4">

      <button
        onClick={onAddTask}
        disabled={!hasColumns}
        className={`px-6 py-3 rounded-full font-bold text-white transition ${
          hasColumns
            ? "bg-[#635fc7] hover:bg-[#a8a4ff]"
            : "bg-[#635fc7] opacity-50 cursor-not-allowed"
        }`}
      >
        + Add New Task
      </button>

      <button className="text-[#828fa3] p-2">
        <MoreVertical size={24} />
      </button>

    </div>
  </header>
);