
import { Link } from "react-router";
import CartWidget from "./CartWidget";
import "./NavBar.css";
export default function NavBar() {
  return (
    <nav className="nav">
      
      <ul className="nav-menu">
        <li>
         <Link to="/">
          <span>
           <img className="nav-logo" src="/img/perfumes/mb-essences-logo.jpg" alt="MB Essences" />
          </span>
         </Link>
        </li>
        <li>
        <Link to="/">Home</Link>
        </li>
        <li><Link to="/category/nicho">Nicho</Link></li>
        <li><Link to="/category/diseñador">Diseñador</Link></li>
        <li><Link to="/category/arabes">Arabes</Link></li>
      </ul>
<Link to="/cart">
    <CartWidget/>
</Link>
    </nav>
  );
}

  