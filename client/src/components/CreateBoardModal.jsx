"use client";
import { X } from "lucide-react";
import { useState, useEffect } from "react";

export default function CreateBoardModal({
  isOpen,
  onClose,
  onSave,
}) {
  const [name, setName] = useState("");
  const [cols, setCols] = useState(["", ""]);

  useEffect(() => {
    if (isOpen) {
      setName("");
      setCols(["", ""]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAdd = () => setCols([...cols, ""]);

  const handleRemove = (i) => {
    setCols(cols.filter((_, idx) => idx !== i));
  };

  const handleChange = (i, val) => {
    const updated = [...cols];
    updated[i] = val;
    setCols(updated);
  };

  const handleSave = () => {
    const formattedCols = cols
      .filter(c => c.trim() !== "")
      .map((c, i) => ({
        id: Date.now() + i,
        name: c,
        tasks: []
      }));

    onSave({
      name,
      columns: formattedCols
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">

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
          Add New Board
        </h3>

        {/* BOARD NAME */}
        <div className="mb-6">
          <label className="text-xs text-[#828fa3] font-bold mb-2 block uppercase">
            Board Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Web Design"
            className="w-full px-4 py-3 rounded-lg 
            bg-transparent border border-white/10 
            text-white placeholder-[#828fa3] text-sm 
            outline-none focus:border-[#635fc7]"
          />
        </div>

        {/* COLUMNS */}
        {/* <div className="mb-6">
          <label className="text-xs text-[#828fa3] font-bold mb-2 block uppercase">
            Board Columns
          </label>

          <div className="space-y-3">
            {cols.map((col, i) => (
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

          <button
            onClick={handleAdd}
            className="w-full mt-3 py-3 
            bg-white/10 text-[#a8a4ff] 
            font-bold rounded-full text-sm 
            hover:bg-white/20 transition"
          >
            + Add New Column
          </button>
        </div> */}

        {/* SAVE */}
        <button
          onClick={handleSave}
          className="w-full py-4 
          bg-gradient-to-r from-[#635fc7] to-[#a8a4ff] 
          text-white font-bold rounded-full 
          hover:opacity-90 transition"
        >
          Create New Board
        </button>

      </div>
    </div>
  );
}