import { useState } from "react";

const emptyForm = {
  title: "",
  body: "",
  category: "",
  priority: "",
  publishDate: "",
};

export default function NoticeForm({ onSuccess }) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { title, body, category, priority, publishDate } = formData;

    if (!title.trim() || !body.trim() || !category || !priority || !publishDate) {
      setError("Please fill in all fields before publishing.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/notices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to publish notice.");
      }

      setSuccess("Notice published successfully.");
      setFormData(emptyForm);
      if (onSuccess) {
        onSuccess(data);
      }
    } catch (err) {
      setError(err.message || "Unable to publish notice right now.");
    } finally {
      setIsSubmitting(false);
    }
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
        />

        <textarea
          name="body"
          placeholder="Notice Description"
          value={formData.body}
          onChange={handleChange}
          className="h-32 w-full rounded border border-slate-300 bg-slate-50 p-3 text-slate-800 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full rounded border border-slate-300 bg-slate-50 p-3 text-slate-800 focus:border-blue-500 focus:outline-none"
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
        />

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}
        {success && <p className="text-sm font-medium text-green-600">{success}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="cursor-pointer rounded bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
        >
          {isSubmitting ? "Publishing..." : "Publish Notice"}
        </button>
      </form>
    </div>
  );
}