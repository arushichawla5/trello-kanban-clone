
"use client";
import { X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

export default function AddTaskModal({ isOpen, onClose, onSave, columns = [] }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subtasks, setSubtasks] = useState(["", ""]);
  const [status, setStatus] = useState("");

  // RESET FORM WHEN OPENn
  useEffect(() => {
    if (isOpen) {
      setTitle ("");
      setDescription("");
      setSubtasks(["", ""]);
      setStatus(columns?.[0]?.name  || " ");
    }
  }, [isOpen, columns]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    const newTask = {
      id: Date.now(),
      title,
      description,
      status,
      subtasks: subtasks.map((s) => ({
        title: s,
        done: false,
      })),
    };

    onSave(newTask);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="relative w-full max-w-md p-8 rounded-2xl 
        bg-gradient-to-br from-[#1a1d2e]/90 to-[#0f1221]/90 
        backdrop-blur-xl border border-white/10 shadow-2xl">

        {/* TITLE */}
        <h3 className="text-2xl font-bold text-white mb-8">
          Add New Task
        </h3>

        {/* TITLE INPUT */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-[#828fa3] mb-2 uppercase">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Take coffee break"
            className="w-full px-4 py-3 rounded-lg 
            bg-transparent border border-white/10 
            text-white placeholder-[#828fa3] text-sm 
            outline-none focus:border-[#635fc7]"
          />
        </div>

        {/* DESCRIPTION */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-[#828fa3] mb-2 uppercase">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            placeholder="e.g. It's always good to take a break..."
            className="w-full px-4 py-3 rounded-lg 
            bg-transparent border border-white/10 
            text-white placeholder-[#828fa3] text-sm 
            outline-none focus:border-[#635fc7]"
          />
        </div>

        {/* SUBTASKS */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-[#828fa3] mb-2 uppercase">
            Subtasks
          </label>

          <div className="space-y-3">
            {subtasks.map((sub, i) => (
              <div key={i} className="flex items-center gap-3">
                <input
                  value={sub}
                  onChange={(e) => {
                    const updated = [...subtasks];
                    updated[i] = e.target.value;
                    setSubtasks(updated);
                  }}
                  placeholder="e.g. Make coffee"
                  className="flex-1 px-4 py-3 rounded-lg 
                  bg-transparent border border-white/10 
                  text-white placeholder-[#828fa3] text-sm 
                  outline-none focus:border-[#635fc7]"
                />
                <button onClick={() => setSubtasks(subtasks.filter((_, idx) => idx !== i))}>
                  <X className="text-[#828fa3] hover:text-[#ea5555]" />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={() => setSubtasks([...subtasks, ""])}
            className="w-full mt-3 py-3 
            bg-white/10 text-[#a8a4ff] 
            font-bold rounded-full text-sm 
            hover:bg-white/20 transition"
          >
            + Add New Subtask
          </button>
        </div>

        {/* STATUS */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-[#828fa3] mb-2 uppercase">
            Status
          </label>

          <div className="relative">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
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

        {/* SUBMIT BUTTON */}
        <button
          onClick={handleSubmit}
          className="w-full py-4 
          bg-gradient-to-r from-[#635fc7] to-[#a8a4ff] 
          text-white font-bold rounded-full 
          hover:opacity-90 transition-all"
        >
          Create Task
        </button>

      </div>
    </div>
  );
}