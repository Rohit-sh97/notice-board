export default function CategoryFilter() {
  return (
    <div className="mx-auto mt-6 max-w-4xl px-4">
      <select className="w-full rounded border border-gray-300 p-3 shadow-sm">
        <option value="">All Categories</option>
        <option value="Exam">Exam</option>
        <option value="Event">Event</option>
        <option value="Holiday">Holiday</option>
        <option value="General">General</option>
      </select>
    </div>
  );
}
