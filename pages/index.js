import Navbar from "../components/Navbar";
import NoticeForm from "../components/NoticeForm";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import NoticeCard from "../components/NoticeCard";

export default function Home() {
  return (
    <div>
      <Navbar />

      <NoticeForm />

      <SearchBar />

      <CategoryFilter />

      <NoticeCard />
    </div>
  );
}