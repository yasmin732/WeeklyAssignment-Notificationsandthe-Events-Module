import { Link } from "react-router-dom";

export interface Community {
  _id: string;
  name: string;
  slug?: string;
  description?: string;
  memberCount?: number;
}

export default function CommunityCard({ community }: { community: Community }) {
  return (
    <article className="community-card">
      <h2><Link to={`/communities/${community._id}`}>{community.name}</Link></h2>
      <p>{community.description || "A place to connect, learn and grow together."}</p>
      {typeof community.memberCount === "number" && <small>{community.memberCount} members</small>}
    </article>
  );
}
