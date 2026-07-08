export default function SearchBar() {
  return (
    <div className="mx-auto mt-6 max-w-4xl px-4">
      <input
        type="text"
        placeholder="Search notices"
        className="w-full rounded border border-gray-300 p-3 shadow-sm"
      />
    </div>
  );
}
