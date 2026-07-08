import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import NoticeForm from "../components/NoticeForm";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import NoticeCard from "../components/NoticeCard";

export default function Home() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/notices");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch notices.");
      }

      setNotices(data);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load notices.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleNoticeAdded = (newNotice) => {
    setNotices((prev) => [newNotice, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        <NoticeForm onSuccess={handleNoticeAdded} />
        <SearchBar />
        <CategoryFilter />
        <NoticeCard notices={notices} loading={loading} error={error} onRefresh={fetchNotices} />
      </main>
    </div>
  );
}