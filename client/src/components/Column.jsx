"use client";
export default function Column({ title }) {
  return (
    <div className="min-w-[280px]">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-[#49c4e5]" />
        <h3 className="text-xs font-bold text-[#828fa3] tracking-[2px] uppercase">
          {title}
        </h3>
      </div>

      <div className="bg-[#e4ebfa] dark:bg-[#2b2c37] h-full rounded-lg" />
    </div>
  );
}
