
"use client";
import { MoreVertical } from "lucide-react";
import { useState } from "react";

export default function TaskCard({ task, onClick, onEdit, onDragStart }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const completed = task.subtasks?.filter((s) => s.done).length;

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.stopPropagation();
        onDragStart(task);
      }}
      onClick={onClick}
      className="group relative p-[1px] rounded-xl bg-gradient-to-r from-[#635fc7]/30 to-[#a8a4ff]/20 mb-5 transition-all duration-300 hover:scale-[1.02] max-w-[300px] w-full"
    >
      {/* CARD INNER */}
      <div className="bg-white/80 dark:bg-[#2b2c37]/90 backdrop-blur-xl rounded-xl p-4 shadow-sm group-hover:shadow-lg transition-all">

        {/* 3 DOTS */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsMenuOpen(!isMenuOpen);
          }}
          className="absolute top-3 right-3 text-[#828fa3] opacity-0 group-hover:opacity-100 transition"
        >
          <MoreVertical size={18} />
        </button>

        {/* MENU */}
        {isMenuOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute right-3 top-10 bg-white dark:bg-[#20212c] shadow-xl rounded-lg p-3 z-50 w-36 border border-white/10 backdrop-blur-md"
          >
            <button
              onClick={() => onEdit(task)}
              className="block w-full text-left text-sm text-[#828fa3] hover:text-[#635fc7] transition"
            >
              Edit Task
            </button>
          </div>
        )}

        {/* TITLE */}
        <h4 className="text-[15px] font-semibold text-black dark:text-white leading-tight group-hover:text-[#635fc7] transition">
          {task.title}
        </h4>

        {/* PROGRESS */}
        <p className="text-[12px] text-[#828fa3] mt-3 font-medium">
          {completed} of {task.subtasks?.length || 0} subtasks
        </p>

        {/* PROGRESS BAR */}
        <div className="w-full h-1.5 bg-[#e4ebfa] dark:bg-[#20212c] rounded-full mt-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#635fc7] to-[#a8a4ff] transition-all"
            style={{
              width: `${
                task.subtasks?.length
                  ? (completed / task.subtasks.length) * 100
                  : 0
              }%`,
            }}
          />
        </div>

      </div>
    </div>
  );
}