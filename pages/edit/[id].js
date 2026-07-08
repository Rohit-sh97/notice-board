import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";

export default function EditPage() {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    category: "",
    priority: "",
    publishDate: "",
  });

  useEffect(() => {
    if (!id) return;

    const fetchNotice = async () => {
      const response = await fetch(`/api/notices/${id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          title: data.title || "",
          body: data.body || "",
          category: data.category || "",
          priority: data.priority || "",
          publishDate: data.publishDate ? new Date(data.publishDate).toISOString().slice(0, 10) : "",
        });
      }
    };

    fetchNotice();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch(`/api/notices/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="mb-6 text-2xl font-bold">Edit Notice</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Notice Title"
              className="w-full rounded border border-slate-300 bg-slate-50 p-3"
            />
            <textarea
              name="body"
              value={formData.body}
              onChange={handleChange}
              placeholder="Notice Description"
              className="h-32 w-full rounded border border-slate-300 bg-slate-50 p-3"
            />
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 bg-slate-50 p-3"
            >
              <option value="">Select Category</option>
              <option value="Exam">Exam</option>
              <option value="Event">Event</option>
              <option value="Holiday">Holiday</option>
              <option value="General">General</option>
            </select>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 bg-slate-50 p-3"
            >
              <option value="">Select Priority</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Normal">Normal</option>
            </select>
            <input
              type="date"
              name="publishDate"
              value={formData.publishDate}
              onChange={handleChange}
              className="w-full rounded border border-slate-300 bg-slate-50 p-3"
            />
            <button type="submit" className="rounded bg-blue-700 px-6 py-3 font-semibold text-white">
              Update Notice
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
