import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/login'>SignUp</NavLink>
            <NavLink to='/register'>Login</NavLink>
        </nav>
    );
}