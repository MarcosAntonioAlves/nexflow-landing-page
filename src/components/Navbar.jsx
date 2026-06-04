export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">NexFlow</h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>Features</li>
        <li>Pricing</li>
        <li>Contact</li>
      </ul>

      <button className="btn-primary">
        Get Started
      </button>
    </nav>
  );
}