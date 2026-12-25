import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function AppShell() {
  const { user, logout } = useAuth();
  async function handleLogout() {
    try { await logout(); } catch { /* logout clears local user even if server is unavailable */ }
  }

  return <>
    <header className="site-header">
      <Link className="brand" to="/communities">Umoja Community</Link>
      <nav aria-label="Main navigation">
        <Link to="/communities">Communities</Link>
        {user ? <>
          <Link to="/profile">My profile</Link>
          <span className="welcome">Hi, {user.name}</span>
          <button type="button" className="secondary-button" onClick={handleLogout}>Sign out</button>
        </> : <>
          <Link to="/login">Sign in</Link>
          <Link to="/register">Register</Link>
        </>}
      </nav>
    </header>
    <Outlet />
  </>;
}
