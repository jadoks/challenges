import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">JADOK</div>

      <nav className="nav">
        <a href="#" className="nav-link">Home</a>
        <a href="#" className="nav-link">About</a>
        <a href="#" className="nav-link">Contact</a>
      </nav>
    </header>
  );
}
