export default function NoticeCard({ notices = [], loading = false, error = "" }) {
  return (
    <div className="mx-auto w-full max-w-4xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-800">Latest Notices</h3>

      {loading && <p className="mt-3 text-slate-600">Loading notices...</p>}
      {error && <p className="mt-3 text-red-600">{error}</p>}

      {!loading && !error && notices.length === 0 && (
        <p className="mt-3 text-slate-600">No notices available yet.</p>
      )}

      <div className="mt-4 space-y-3">
        {notices.map((notice) => (
          <div key={notice.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <h4 className="text-lg font-semibold text-slate-800">{notice.title}</h4>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                {notice.priority}
              </span>
            </div>
            <p className="mt-2 text-slate-600">{notice.body}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
              <span>Category: {notice.category}</span>
              <span>Published: {new Date(notice.publishDate).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
