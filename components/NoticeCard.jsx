import { useState } from "react";

export default function NoticeCard({ notices = [], loading = false, error = "", onRefresh }) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ title: "", body: "", category: "", priority: "", publishDate: "" });
  const [message, setMessage] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const handleDelete = async (id) => {
    setIsBusy(true);
    setMessage("");

    try {
      const response = await fetch(`/api/notices/${id}`, { method: "DELETE" });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete notice.");
      }

      setMessage("Notice deleted.");
      if (onRefresh) onRefresh();
    } catch (err) {
      setMessage(err.message || "Unable to delete notice.");
    } finally {
      setIsBusy(false);
      setOpenMenuId(null);
    }
  };

  const startEdit = (notice) => {
    setEditingId(notice.id);
    setDraft({
      title: notice.title,
      body: notice.body,
      category: notice.category,
      priority: notice.priority,
      publishDate: notice.publishDate ? new Date(notice.publishDate).toISOString().slice(0, 10) : "",
    });
    setOpenMenuId(null);
    setMessage("");
  };

  const handleSave = async (id) => {
    setIsBusy(true);
    setMessage("");

    try {
      const response = await fetch(`/api/notices/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Failed to update notice.");
      }

      setMessage("Notice updated.");
      setEditingId(null);
      if (onRefresh) onRefresh();
    } catch (err) {
      setMessage(err.message || "Unable to update notice.");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-slate-800">Latest Notices</h3>
        {message && <p className="text-sm font-medium text-green-700">{message}</p>}
      </div>

      {loading && <p className="mt-3 text-slate-600">Loading notices...</p>}
      {error && <p className="mt-3 text-red-600">{error}</p>}

      {!loading && !error && notices.length === 0 && (
        <p className="mt-3 text-slate-600">No notices available yet.</p>
      )}

      <div className="mt-4 space-y-3">
        {notices.map((notice) => {
          const isEditing = editingId === notice.id;
          return (
            <div key={notice.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        value={draft.title}
                        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                        className="w-full rounded border border-slate-300 bg-white p-2 text-slate-800"
                      />
                      <textarea
                        value={draft.body}
                        onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                        className="h-24 w-full rounded border border-slate-300 bg-white p-2 text-slate-800"
                      />
                      <div className="flex flex-wrap gap-2">
                        <select
                          value={draft.category}
                          onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                          className="rounded border border-slate-300 bg-white p-2 text-slate-800"
                        >
                          <option value="">Select Category</option>
                          <option value="Exam">Exam</option>
                          <option value="Event">Event</option>
                          <option value="Holiday">Holiday</option>
                          <option value="General">General</option>
                        </select>
                        <select
                          value={draft.priority}
                          onChange={(e) => setDraft({ ...draft, priority: e.target.value })}
                          className="rounded border border-slate-300 bg-white p-2 text-slate-800"
                        >
                          <option value="">Select Priority</option>
                          <option value="Urgent">Urgent</option>
                          <option value="High">High</option>
                          <option value="Normal">Normal</option>
                        </select>
                        <input
                          type="date"
                          value={draft.publishDate}
                          onChange={(e) => setDraft({ ...draft, publishDate: e.target.value })}
                          className="rounded border border-slate-300 bg-white p-2 text-slate-800"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <h4 className="text-lg font-semibold text-slate-800">{notice.title}</h4>
                      <p className="mt-2 text-slate-600">{notice.body}</p>
                      <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
                        <span>Category: {notice.category}</span>
                        <span>Published: {new Date(notice.publishDate).toLocaleDateString()}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                    {notice.priority}
                  </span>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(openMenuId === notice.id ? null : notice.id)}
                      className="rounded-full p-2 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                      aria-label="Notice actions"
                    >
                      ⋮
                    </button>

                    {openMenuId === notice.id && (
                      <div className="absolute right-0 z-10 mt-2 w-28 rounded-lg border border-slate-200 bg-white shadow-lg">
                        <button
                          type="button"
                          onClick={() => startEdit(notice)}
                          className="block w-full px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(notice.id)}
                          className="block w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-slate-100"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleSave(notice.id)}
                    disabled={isBusy}
                    className="rounded bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
                  >
                    {isBusy ? "Saving..." : "Save"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
