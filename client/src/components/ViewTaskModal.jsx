
"use client";
import { MoreVertical, ChevronDown } from "lucide-react";
import { useState, useEffect, useEffectEvent } from "react";

export default function ViewTaskModal({
  task,
  onClose,
  onUpdate,
  onDelete,
  columns = [],
}) {
  const [localTask, setLocalTask] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ FIX: sync task safely
  useEffect(() => {
    if (task) {
      setLocalTask(task);
    }
  }, [task]);

  // ✅ SAFE GUARD
  if (!task || !localTask) return null;

  const completed =
    localTask.subtasks?.filter((s) => s.done)?.length || 0;

  // ✅ TOGGLE SUBTASK
  const toggleSubtask = (index) => {
    const updated = [...localTask.subtasks];
    updated[index].done = !updated[index].done;

    const newTask = { ...localTask, subtasks: updated };
    setLocalTask(newTask);
  };

  // ✅ STATUS CHANGE
  const handleStatusChange = (status) => {
    const updated = { ...localTask, status };
    setLocalTask(updated);
    onUpdate(updated);
  };

  // ✅ CLOSE → AUTO SAVE
  const handleClose = () => {
    onUpdate(localTask);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">

      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* MODAL */}
      <div className="relative w-full max-w-md p-8 rounded-2xl 
        bg-gradient-to-br from-[#1a1d2e]/90 to-[#0f1221]/90 
        backdrop-blur-xl border border-white/10 shadow-2xl">

        {/* HEADER */}
        <div className="flex justify-between items-start mb-6">

          <h2 className="text-xl font-bold text-white pr-6">
            {localTask.title}
          </h2>

          {/* 3 DOT MENU */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#828fa3]"
            >
              <MoreVertical />
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-32 
                bg-[#20212c] rounded-lg shadow-lg p-2 z-50">

                <button
                  onClick={() => onDelete(localTask)}
                  className="block w-full text-left text-red-400 text-sm"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="text-[#828fa3] text-sm mb-6 leading-relaxed">
          {localTask.description}
        </p>

        {/* SUBTASKS */}
        <div className="mb-6">
          <p className="text-[#828fa3] text-xs font-bold mb-3">
            Subtasks ({completed} of {localTask.subtasks?.length || 0})
          </p>

          <div className="space-y-3">
            {localTask.subtasks?.map((sub, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-lg 
                bg-white/5 hover:bg-white/10 transition"
              >
                <input
                  type="checkbox"
                  checked={sub.done}
                  onChange={() => toggleSubtask(i)}
                  className="accent-[#635fc7]"
                />

                <p
                  className={`text-sm ${
                    sub.done
                      ? "line-through text-[#828fa3]"
                      : "text-white"
                  }`}
                >
                  {sub.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* STATUS */}
        <div>
          <p className="text-[#828fa3] text-xs font-bold mb-2">
            Current Status
          </p>

          <div className="relative">
            <select
              value={localTask.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="w-full px-4 py-3 rounded-lg 
              bg-transparent border border-white/10 
              text-white text-sm appearance-none 
              outline-none focus:border-[#635fc7]"
            >
              {columns.map((col) => (
                <option key={col.id}>{col.name}</option>
              ))}
            </select>

            <ChevronDown
              className="absolute right-4 top-3.5 text-[#635fc7]"
              size={18}
            />
          </div>
        </div>

      </div>
    </div>
  );
}