import { useEffect, useState } from "react";
import CommunityCard, { type Community } from "../components/CommunityCard";
import SearchForm from "../components/SearchForm";
import { useDebounce } from "../hooks/useDebounce";

export default function CommunitiesPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 350);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true); setError("");
      try {
        const params = new URLSearchParams();
        if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());
        const response = await fetch(`/api/communities?${params.toString()}`, {
          credentials: "include", signal: controller.signal,
        });
        if (!response.ok) throw new Error("Unable to load communities.");
        const result = await response.json();
        setCommunities(result.communities ?? result.data?.communities ?? result.data ?? result);
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError(e instanceof Error ? e.message : "Something went wrong.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [debouncedSearch]);

  return (
    <main className="page">
      <h1>Discover communities</h1>
      <p>Find people who share your interests and goals.</p>
      <SearchForm value={search} onChange={setSearch} />
      {loading && <p>Loading communities...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && communities.length === 0 && <p>No communities found.</p>}
      <section className="community-grid">
        {communities.map((community) => <CommunityCard key={community._id} community={community} />)}
      </section>
    </main>
  );
}
