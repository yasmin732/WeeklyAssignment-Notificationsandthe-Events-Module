import { useState } from "react";
import { useAuth } from "../auth/useAuth";

export default function JoinButton({ communityId }: { communityId: string }) {
  const { user } = useAuth();
  const [joined, setJoined] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function join() {
    if (!user) { setError("Please sign in to join this community."); return; }
    setBusy(true); setError("");
    try {
      const response = await fetch(`/api/communities/${communityId}/members`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.message || "Could not join community.");
      }
      setJoined(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setBusy(false); }
  }

  return (
    <div>
      <button type="button" onClick={join} disabled={busy || joined}>
        {busy ? "Joining..." : joined ? "Joined" : "Join community"}
      </button>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
