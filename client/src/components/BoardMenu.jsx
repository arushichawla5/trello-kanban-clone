export default function BoardMenu({ isOpen, onEdit, onDelete }) {
  if (!isOpen) return null;
  return (
    <div className="absolute top-20 right-8 w-48 bg-white dark:bg-[#20212c] shadow-xl rounded-lg border border-[#e4ebfa] dark:border-[#3e3f4e] p-4 flex flex-col gap-4 z-[60]">
      <button
        onClick={onEdit}
        className="text-left text-[#828fa3] hover:text-[#635fc7] transition-colors font-medium text-sm"
      >
        Edit Board
      </button>
      <button
        onClick={onDelete}
        className="text-left text-[#ea5555] hover:text-[#ff9898] transition-colors font-medium text-sm"
      >
        Delete Board
      </button>
    </div>
  );
}
