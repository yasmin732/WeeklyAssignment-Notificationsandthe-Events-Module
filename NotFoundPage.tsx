import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return <main className="page"><h1>404 – Page not found</h1><p>The page you are looking for does not exist.</p><Link to="/communities">Go to communities</Link></main>;
}
