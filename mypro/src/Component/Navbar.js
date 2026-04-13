// import { useContext } from "react";
// import { ThemeContext } from "../Context/ThemeContext";
// import { Link, NavLink, Outlet } from "react-router-dom";


// function Navbar(){
//     const{ user }=useContext(ThemeContext);
//      return (
//         <>
//             <header>
//                 <nav className="navbar navbar-expand-lg shadow-sm px-4" style={{ backgroundColor: "#2c2c2c" }}>
                    
//                     {/* 🔥 Brand Logo */}
//                     <Link className="navbar-brand text-white fw-bold fs-4" to="/home">
//                         🪑 FurniShop
//                     </Link>

//                     <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
//                         <span className="navbar-toggler-icon"></span>
//                     </button>

//                     <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
                        
//                         {/* 🔥 Left Links */}
//                         <ul className="navbar-nav">
//                             <li className="nav-item">
//                                 <NavLink className="nav-link text-white mx-2" to="/home">Home</NavLink>
//                             </li>
//                             <li className="nav-item">
//                                 <NavLink className="nav-link text-white mx-2" to="/about">About</NavLink>
//                             </li>
//                         </ul>

//                         {/* 🔥 Right Section */}
//                         <ul className="navbar-nav align-items-center">

//                             {user === null ? (
//                                 <>
//                                     <li className="nav-item mx-2">
//                                         <Link to="/login" className="btn btn-outline-light px-3">
//                                             Login
//                                         </Link>
//                                     </li>
//                                     <li className="nav-item mx-2">
//                                         <Link to="/reg" className="btn btn-warning px-3 fw-bold">
//                                             Register
//                                         </Link>
//                                     </li>
//                                 </>
//                             ) : (
//                                 <>
//                                     <li className="nav-item mx-2">
//                                         <NavLink className="nav-link text-white" to="/cart">
//                                             🛒 Cart
//                                         </NavLink>
//                                     </li>

//                                     <li className="nav-item mx-2 text-white">
//                                         👤 {user?.username}
//                                     </li>

//                                     <li className="nav-item mx-2">
//                                         <Link to="/logout" className="btn btn-danger px-3">
//                                             Logout
//                                         </Link>
//                                     </li>
//                                 </>
//                             )}
//                         </ul>
//                     </div>
//                 </nav>
//             </header>

//             <main className="p-3">
//                 <Outlet />
//             </main>
//         </>
//     )
// }

// export default Navbar;

import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { Link, NavLink, Outlet } from "react-router-dom";

function Navbar() {
    const { user } = useContext(ThemeContext);

    // Derived flags for cleaner code
    const isAdmin = user?.role === "ADMIN";
    const isUser = user?.role === "USER";

    return (
        <>
            <header>
                <nav className="navbar navbar-expand-lg shadow-sm px-4" style={{ backgroundColor: "#2c2c2c" }}>
                    
                    {/* 🔥 Brand Logo - Redirects based on role */}
                    <Link className="navbar-brand text-white fw-bold fs-4" to={isAdmin ? "/admin" : "/home"}>
                        🪑 FurniShop
                    </Link>

                    <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
                        
                        {/* 🔥 Left Side Links */}
                        <ul className="navbar-nav">
                            {/* Home and About are visible to both or specific roles */}
                            <li className="nav-item">
                                <NavLink className="nav-link text-white mx-2" to={isAdmin ? "/admin" : "/home"}>Home</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link text-white mx-2" to="/about">About</NavLink>
                            </li>

                            {/* --- ADMIN ONLY LINKS --- */}
                            {isAdmin && (
                                <>
                                    <li className="nav-item">
                                        <NavLink className="nav-link text-warning mx-2 fw-bold" to="/addproduct">Add Product</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="nav-link text-info mx-2" to="/showproduct">Show Products</NavLink>
                                    </li>
                                </>
                            )}
                        </ul>

                        {/* 🔥 Right Section */}
                        <ul className="navbar-nav align-items-center">
                            {user === null ? (
                                <>
                                    <li className="nav-item mx-2">
                                        <Link to="/login" className="btn btn-outline-light px-3">Login</Link>
                                    </li>
                                    <li className="nav-item mx-2">
                                        <Link to="/reg" className="btn btn-warning px-3 fw-bold">Register</Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    {/* --- USER ONLY LINK --- */}
                                    {isUser && (
                                        <li className="nav-item mx-2">
                                            <NavLink className="nav-link text-white" to="/cart">
                                                🛒 Cart
                                            </NavLink>
                                        </li>
                                    )}

                                    <li className="nav-item mx-2 text-white">
                                        <span className="badge bg-secondary me-2">{user?.role}</span>
                                        👤 {user?.username}
                                    </li>

                                    <li className="nav-item mx-2">
                                        <Link to="/logout" className="btn btn-danger btn-sm px-3">Logout</Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </nav>
            </header>

            <main className="p-3">
                <Outlet />
            </main>
        </>
    );
}

export default Navbar;