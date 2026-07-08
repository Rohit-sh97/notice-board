import Navbar from "../components/Navbar";
import NoticeForm from "../components/NoticeForm";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import NoticeCard from "../components/NoticeCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        <NoticeForm />
        <SearchBar />
        <CategoryFilter />
        <NoticeCard />
      </main>
    </div>
  );
}