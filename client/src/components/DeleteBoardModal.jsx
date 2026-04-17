"use client";
import React from "react";

export default function DeleteBoardModal({ isOpen, onClose, onDelete, boardName }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#2b2c37] rounded-xl p-8 shadow-2xl text-white">
        
        <h2 className="text-[#ea5555] text-xl font-bold mb-4">
          Delete this board?
        </h2>

        <p className="text-[#828fa3] text-sm mb-6">
          Are you sure you want to delete the ‘{boardName}’ board? This action cannot be reversed.
        </p>

        <div className="flex gap-4">
          
          {/* DELETE */}
          <button
            onClick={onDelete} // 🔥 HERE
            className="flex-1 py-3 rounded-full bg-[#ea5555] text-white font-bold"
          >
            Delete
          </button>

          {/* CANCEL */}
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-full bg-white text-[#635fc7] font-bold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}