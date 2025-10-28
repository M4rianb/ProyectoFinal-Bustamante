
import CartWidget from "./CartWidget";
import "./NavBar.css";
export default function NavBar() {
  return (
    <nav className="nav">
      <img className="nav__logo" src="/img/perfumes/mb-essences-logo.jpg" alt="MB Essences" />
      <ul className="nav__menu">
        <li><a href="/">Home</a></li>
        <li><a href="/">Nicho</a></li>
        <li><a href="/">Diseñador</a></li>
        <li><a href="/">Árabes</a></li>
      </ul>
      <CartWidget/>
    </nav>
  );
}

        