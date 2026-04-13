// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import './RegLog.css';

// function Register(){
//     const navigate = useNavigate();
//     const[formdata,setFormdata]=useState({
//          username:'',
//         password:'',
//         role:''
//     });

//     const[username,setUsername]=useState('');
//     const[step,setStep]=useState(1);
//     const[otp,setOtp]=useState("");

//     const handleSubmit = async(event)=>{
//         event.preventDefault();
//         try{
//             const data=await axios.post('http://localhost:8080/user/saveu',formdata);
//             console.log(data);
//             setUsername(formdata.username);
//             setFormdata({username:'',password:'',role:''});
//             setStep(2);
//         }
//         catch(err){
//             console.log(err);
//             alert(err);
//         }
//     }

//     const verifyOtp=async()=>{
//         await axios.post("http://localhost:8080/user/verify-otp",{
//             username:username,
//             otp:otp,
//         })
//         .catch((err)=>console.log(err));
//         alert("Registration SuccessFull")
//         setFormdata({username:'',password:'',role:''});
//         navigate("/login");
//     };

//     const handleChange = (event)=>{
//         setFormdata(
//             {
//                 ...formdata,
//                 [event.target.name]:event.target.value
//             }
//         )
//     }


//      return (
//       <>
//         <div className="register-page">

//     {step === 1 && (
//         <div className="register-card">

//             <h2 className="title">🪑 Create Account</h2>
//             <p className="subtitle">Join FurniShop & explore premium furniture</p>

//             <form onSubmit={handleSubmit}>
//                 <div className="input-group">
//                     <span>👤</span>
//                     <input
//                         type="text"
//                         placeholder="Username"
//                         name="username"
//                         value={formdata.username}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>

//                 <div className="input-group">
//                     <span>🔒</span>
//                     <input
//                         type="password"
//                         placeholder="Password"
//                         name="password"
//                         value={formdata.password}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>

//                 <div className="input-group">
//                     <span>🎯</span>
//                     <select
//                         name="role"
//                         value={formdata.role}
//                         onChange={handleChange}
//                         required
//                     >
//                         <option value="">Select Role</option>
//                         <option value="USER">User</option>
//                         <option value="ADMIN">Admin</option>
//                     </select>
//                 </div>

//                 <button className="register-btn">Register</button>
//             </form>
//         </div>
//     )}

//     {step === 2 && (
//         <div className="register-card text-center">
//             <h3>🔐 OTP Verification</h3>
//             <p>Enter OTP sent to your email</p>

//             <input
//                 className="otp-input"
//                 placeholder="Enter OTP"
//                 onChange={e => setOtp(e.target.value)}
//             />

//             <button className="verify-btn" onClick={verifyOtp}>
//                 Verify OTP
//             </button>
//         </div>
//     )}
// </div>
//         </>
//     )

// }

// export default Register;

import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './RegLog.css';

function Register(){
    const navigate = useNavigate();

    const[formdata,setFormdata]=useState({
        username:'',
        password:''
    });

    const[username,setUsername]=useState('');
    const[step,setStep]=useState(1);
    const[otp,setOtp]=useState("");

    const handleSubmit = async(event)=>{
        event.preventDefault();
        try{
            // 🔥 Send only username & password
            const data=await axios.post('http://localhost:8080/user/saveu',{
                username: formdata.username,
                password: formdata.password
            });

            console.log(data);

            setUsername(formdata.username);
            setFormdata({username:'',password:''});
            setStep(2);

        }
        catch(err){
            console.log(err);
            alert("Registration failed");
        }
    }

    const verifyOtp=async()=>{
        await axios.post("http://localhost:8080/user/verify-otp",{
            username:username,
            otp:otp,
        })
        .catch((err)=>console.log(err));

        alert("Registration Successful");

        setFormdata({username:'',password:''});
        navigate("/login");
    };

    const handleChange = (event)=>{
        setFormdata({
            ...formdata,
            [event.target.name]:event.target.value
        });
    }

    return (
      <>
        <div className="register-page">

    {step === 1 && (
        <div className="register-card">

            <h2 className="title">🪑 Create Account</h2>
            <p className="subtitle">Join FurniShop & explore premium furniture</p>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <span>👤</span>
                    <input
                        type="text"
                        placeholder="Username"
                        name="username"
                        value={formdata.username}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <span>🔒</span>
                    <input
                        type="password"
                        placeholder="Password"
                        name="password"
                        value={formdata.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* ❌ ROLE REMOVED */}

                <button className="register-btn">Register</button>
            </form>
        </div>
    )}

    {step === 2 && (
        <div className="register-card text-center">
            <h3>🔐 OTP Verification</h3>
            <p>Enter OTP sent to your email</p>

            <input
                className="otp-input"
                placeholder="Enter OTP"
                onChange={e => setOtp(e.target.value)}
            />

            <button className="verify-btn" onClick={verifyOtp}>
                Verify OTP
            </button>
        </div>
    )}
</div>
      </>
    )
}

export default Register;