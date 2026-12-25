import { Link, Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <>
            <nav className="navbar navbar-expand-sm bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Welcome</a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNavAltMarkup"
                        aria-controls="navbarNavAltMarkup"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav">
                            <Link to='/' className="nav-link active" aria-current="page">Home</Link>
                            <Link   to='/login' className="nav-link" href="#">SignIn</Link>
                            <Link   to='/register' className="nav-link" href="#">Register</Link>
                            <Link   to='/articles/new' className="nav-link">Create Article</Link>
                            <a className="nav-link" href="#">Pricing</a>
                            <a className="nav-link disabled" aria-disabled="true">Disabled</a>
                        </div>
                    </div>
                </div>
            </nav>
            <Outlet />
        </>
    )
}
