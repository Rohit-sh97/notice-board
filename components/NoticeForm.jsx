import { useState } from "react";

export default function NoticeForm() {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    category: "",
    priority: "",
    publishDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitted notice:", formData);
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="mb-6 text-2xl font-bold text-slate-800">Create Notice</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Notice Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full rounded border border-slate-300 bg-slate-50 p-3 text-slate-800 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          required
        />

        <textarea
          name="body"
          placeholder="Notice Description"
          value={formData.body}
          onChange={handleChange}
          className="h-32 w-full rounded border border-slate-300 bg-slate-50 p-3 text-slate-800 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full rounded border border-slate-300 bg-slate-50 p-3 text-slate-800 focus:border-blue-500 focus:outline-none"
          required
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
          className="w-full rounded border border-slate-300 bg-slate-50 p-3 text-slate-800 focus:border-blue-500 focus:outline-none"
          required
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
          className="w-full rounded border border-slate-300 bg-slate-50 p-3 text-slate-800 focus:border-blue-500 focus:outline-none"
          required
        />

        <button
          type="submit"
          className="rounded bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
        >
          Publish Notice
        </button>
      </form>
    </div>
  );
}