import { Link } from 'react-router-dom';
import './Header.css';
import logo from '../starlet.png'

const Header = () => {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="Starlet Seyahat Logo" className="logo-image" />
          </Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/">Ana Sayfa</Link></li>
          <li><Link to="/services">Hizmetler</Link></li>
          <li><Link to="/hakkımızda">Hakkımızda</Link></li>
          <li><Link to="/contact">İletişim</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;