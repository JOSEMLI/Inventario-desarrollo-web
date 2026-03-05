import { NavLink } from "react-router";

export default function Navbar() {

    
const cls = (isActive: boolean) =>
    `navbar__link${isActive ? " navbar__link--active" : ""}`;


    return (
        <nav className="navbar">
            <NavLink to="/" end className={({ isActive }) => cls(isActive)}>Home</NavLink>
            <NavLink to="/inventario" end className={({ isActive }) => cls(isActive)}>Inventario</NavLink>
            <NavLink to="/productos" end className={({ isActive }) => cls(isActive)}>Productos</NavLink>
            <NavLink to="/proveedores" end className={({ isActive }) => cls(isActive)}>Proveedores</NavLink>
            <NavLink to="/pedidos" end className={({ isActive }) => cls(isActive)}>Pedidos</NavLink>
        </nav>
    );
}