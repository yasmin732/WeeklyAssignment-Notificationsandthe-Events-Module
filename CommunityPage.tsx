import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import JoinButton from "../components/JoinButton";
import type { Community } from "../components/CommunityCard";

export default function CommunityPage() {
  const { id } = useParams<{ id: string }>();
  const [community, setCommunity] = useState<Community | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/communities/${id}`, { credentials: "include", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Community not found.");
        return response.json();
      })
      .then((result) => setCommunity(result.community ?? result.data?.community ?? result.data ?? result))
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message || "Unable to load community.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id]);

  if (loading) return <main className="page"><p>Loading community...</p></main>;
  if (error || !community) return <main className="page"><h1>Community not found</h1><Link to="/communities">Back to communities</Link></main>;

  return (
    <main className="page">
      <Link to="/communities">← All communities</Link>
      <h1>{community.name}</h1>
      <p>{community.description}</p>
      <JoinButton communityId={community._id} />
    </main>
  );
}
