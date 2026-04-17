
"use client";
import { X } from "lucide-react";
import { useState, useEffect, useEffectEvent } from "react";

export default function EditBoardModal({
  isOpen,
  onClose,
  columns = [],
  setColumns,
}) {
  const [localCols, setLocalCols] = useState([""]);

  // PREFILL
  useEffect(() => {
    if (isOpen) {
      if (!columns || columns.length === 0) {
        setLocalCols([""]);
      } else {
        setLocalCols(columns.map((c) => c.name));
      }
    }
  }, [isOpen, columns]);

  if (!isOpen) return null;

  const handleAdd = () => setLocalCols([...localCols, ""]);

  const handleRemove = (index) => {
    setLocalCols(localCols.filter((_, i) => i !== index));
  };

  const handleChange = (index, value) => {
    const updated = [...localCols];
    updated[index] = value;
    setLocalCols(updated);
  };

  const handleSave = () => {
    const formatted = localCols
      .filter((c) => c.trim() !== "")
      .map((c, i) => ({
        id: Date.now() + i,
        name: c,
        tasks: [],
      }));

    setColumns(formatted);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">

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
          Edit Board
        </h3>

        {/* LABEL */}
        <p className="text-xs font-bold text-[#828fa3] mb-4 uppercase">
          Board Columns
        </p>

        {/* INPUT LIST */}
        <div className="space-y-4">

          {localCols.map((col, i) => (
            <div key={i} className="flex items-center gap-3">

              <input
                value={col}
                onChange={(e) => handleChange(i, e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg 
                bg-transparent border border-white/10 
                text-white text-sm 
                outline-none focus:border-[#635fc7]"
              />

              <button onClick={() => handleRemove(i)}>
                <X className="text-[#828fa3] hover:text-[#ea5555]" />
              </button>

            </div>
          ))}

        </div>

        {/* ADD BUTTON */}
        <button
          onClick={handleAdd}
          className="w-full mt-6 py-3 
          bg-white/10 text-[#a8a4ff] 
          font-bold rounded-full text-sm 
          hover:bg-white/20 transition"
        >
          + Add New Column
        </button>

        {/* SAVE BUTTON */}
        <button
          onClick={handleSave}
          className="w-full mt-4 py-4 
          bg-gradient-to-r from-[#635fc7] to-[#a8a4ff] 
          text-white font-bold rounded-full 
          hover:opacity-90 transition-all"
        >
          Save Changes
        </button>

      </div>
    </div>
  );
}