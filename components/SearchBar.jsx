export default function SearchBar() {
  return (
    <div className="mx-auto mt-6 max-w-4xl px-4">
      <input
        type="text"
        placeholder="Search notices"
        className="w-full rounded border border-slate-300 bg-slate-50 p-3 text-slate-800 shadow-sm placeholder-slate-500 focus:border-blue-500 focus:outline-none"
      />
    </div>
  );
}
