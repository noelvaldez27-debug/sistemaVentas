import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Dashboard', icon: '📊' },
        { path: '/productos', label: 'Productos', icon: '📦' },
        { path: '/proveedores', label: 'Proveedores', icon: '🏢' },
        { path: '/entradas', label: 'Entradas', icon: '📥' },
        { path: '/salidas', label: 'Salidas', icon: '📤' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <h1 className="navbar-title">📋 Sistema de Inventario</h1>
            </div>
            <ul className="navbar-menu">
                {navItems.map((item) => (
                    <li key={item.path}>
                        <Link
                            to={item.path}
                            className={`navbar-link ${location.pathname === item.path ? 'navbar-link-active' : ''}`}
                        >
                            <span className="navbar-icon">{item.icon}</span>
                            <span className="navbar-label">{item.label}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navbar;
