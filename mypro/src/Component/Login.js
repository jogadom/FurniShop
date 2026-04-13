// import { useContext, useEffect, useState } from "react";
// import { ThemeContext } from "../Context/ThemeContext";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import './RegLog.css';

// function Login(){

//     const {login,getId}=useContext(ThemeContext);
//     const navigate = useNavigate();

//     const[formdata,setFormdata]=useState({
//         username:"",
//         password:"",
//         role:""
//     });

//     useEffect(()=>{
//         const token=localStorage.getItem("token");

//         if(token){
//             axios.get("http://localhost:8080/user/gettoken",
//                 null,{
//                     headers:{
//                         Authorization: `Bearer ${token}`
//                     }
//                 }
//             )
//             .then(res=>console.log("Token validate:",res.data))
//             .catch(err=>console.log("Token Invalidate:",err));
//         }
//     },[]);

//     const handleSubmit = async(e)=>{
//         e.preventDefault();
//         try{
//             const res= await axios.post("http://localhost:8080/user/login",formdata);
//             const{jwt,user}=res.data;
//             localStorage.setItem("token",jwt);
//             sessionStorage.setItem("userId",user.id);
//             sessionStorage.setItem("userRole",user.role);
//             localStorage.setItem("user",JSON.stringify(user));
//             console.log("Login Success: "+user.id); 
//             console.log("Login Success: "+user.username); 
//             console.log("Login Success: "+user.role); 

//             //ROle Base Navigaion
//             if(user.role === "ADMIN"){
//                 login(user.username);
//                 getId(user.id);
//                 navigate("/admin");
//             }else if(user.role==="USER"){
//                 login(user.username);
//                 getId(user.id);
//                 navigate("/home");
//             }

//             setFormdata({username:"",password:"",role:""});
//         }catch(err){
//             console.error(err);
//             alert("Invalid Credentials");
//         }
//     };

//     const handleChange=(event)=>{
//         setFormdata({
//             ...formdata,
//             [event.target.name]:event.target.value
//         })
//     }

//    return (
//         <div className="login-page">

//             <div className="login-card">

//                 <h2 className="title">Welcome Back 👋</h2>
//                 <p className="subtitle">Login to FurniShop</p>

//                 <form onSubmit={handleSubmit}>

//                     <div className="input-group">
//                         <input
//                             type="text"
//                             placeholder="Username"
//                             name="username"
//                             value={formdata.username}
//                             onChange={handleChange}
//                             required
//                         />
//                     </div>

//                     <div className="input-group">
//                         <input
//                             type="password"
//                             placeholder="Password"
//                             name="password"
//                             value={formdata.password}
//                             onChange={handleChange}
//                             required
//                         />
//                     </div>

//                     {/* Optional role (you can remove this if not needed) */}
//                     <div className="input-group">
//                         <select
//                             name="role"
//                             value={formdata.role}
//                             onChange={handleChange}
//                         >
//                             <option value="">Select Role</option>
//                             <option value="USER">User</option>
//                             <option value="ADMIN">Admin</option>
//                         </select>
//                     </div>

//                     <button className="login-btn">Login</button>

//                 </form>

//                 <p className="bottom-text">
//                     Don’t have an account? <Link to="/reg">Register</Link>
//                 </p>

//             </div>
//         </div>
//     )
// }

// export default Login;

import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import './RegLog.css';

function Login() {
    const { login, getId } = useContext(ThemeContext);
    const navigate = useNavigate();

    const [formdata, setFormdata] = useState({
        username: "",
        password: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:8080/user/login", {
                username: formdata.username,
                password: formdata.password
            });

            // 🔥 Extract both JWT and the User object (which has the role)
            const { jwt, user } = res.data;

            // 1. Save Token
            localStorage.setItem("token", jwt);
            
            // 2. Update Context with FULL user object
            login(user); 
            getId(user.id);

            // 3. Professional Redirection
            if (user.role === "ADMIN") {
                alert(`Welcome Admin: ${user.username}`);
                navigate("/admin");
            } else {
                alert(`Welcome back, ${user.username}`);
                navigate("/home");
            }

        } catch (err) {
            console.error("Login Error:", err);
            alert("Invalid Credentials. Please try again.");
        }
    };

    const handleChange = (event) => {
        setFormdata({
            ...formdata,
            [event.target.name]: event.target.value
        });
    };

    return (
        <div className="login-page">
            <div className="login-card shadow-lg">
                <h2 className="title">Welcome Back 👋</h2>
                <p className="subtitle">Login to your FurniShop account</p>

                <form onSubmit={handleSubmit}>
                    <div className="input-group mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Username"
                            name="username"
                            value={formdata.username}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group mb-4">
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            name="password"
                            value={formdata.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-100 login-btn">
                        Login
                    </button>
                </form>

                <p className="bottom-text mt-3">
                    Don’t have an account? <Link to="/reg" className="text-primary fw-bold">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;