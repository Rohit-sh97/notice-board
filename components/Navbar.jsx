export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold">Notice Board</h1>
          <p className="text-sm text-blue-100">Manage campus notices with ease</p>
        </div>
        <span className="rounded-full border border-blue-300 px-3 py-1 text-sm">
          Admin Panel
        </span>
      </div>
    </nav>
  );
}
