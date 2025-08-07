import { Link } from "react-router";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to AgriTrack</h1>
      <div className="home-links">
        <Link to="/login" className="button-link">
          Login
        </Link>
        <Link to="/register" className="button-link">
          Register
        </Link>
      </div>
    </div>
  );
}
