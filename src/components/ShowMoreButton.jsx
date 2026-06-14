'use client';

export default function ShowMoreButton({ onClick, hasMore }) {
  if (!hasMore) return null;

  return (
    <div className="flex justify-center mt-10">
      <button
        onClick={onClick}
        className="border-1 border-black text-black italic px-12 py-3 rounded-md hover:bg-black hover:text-white transition-all duration-300"
      >
        Show More
      </button>
    </div>
  );
}