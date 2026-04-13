// import { useContext, useEffect } from "react";
// import { ThemeContext } from "../Context/ThemeContext";
// import { useNavigate } from "react-router-dom";
// import api from "../Context/Api";


// function Logout(){
//     const{logout} = useContext(ThemeContext);
//     const navigate=useNavigate();

//     useEffect(()=>{
//         api.get('/user/logout');
//     },[])

//     return(
//         <>
//         <p>This iS LogOut Component{logout()}</p>
//         {
//             setTimeout(() => {
//                 navigate("/home")
//             }, 1000)

//         }
//         </>
//     )
// }

// export default Logout;
import { useContext, useEffect } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useNavigate } from "react-router-dom";

function Logout() {
    const { logout } = useContext(ThemeContext);
    const navigate = useNavigate();

    useEffect(() => {
        // Execute the cleanup logic
        logout();
        
        // Redirect the user to login or home immediately
        navigate("/login");
    }, [logout, navigate]);

    return (
        <div className="container mt-5 text-center">
            <h2>Logging you out...</h2>
        </div>
    );
}

export default Logout;