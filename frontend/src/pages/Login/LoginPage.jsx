import "./LoginPage.css";
import SignUpPage from "../SignUp/SignUp.jsx";
import { useState } from "react";


function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [activeForm, setActiveForm] = useState("login");




    async function handleSubmit(e) {
        e.preventDefault();

        const response = await fetch("http://localhost:3000/api/auth/login", {

            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: email,
                password: password,
            }),


        });

        const loginResult = await response.json();

        if (response.ok) {
            setMessage(loginResult.message);
            localStorage.setItem("userId", loginResult.userId);
            localStorage.setItem("userName", loginResult.name);

        } else {
            setMessage(loginResult.message);
        }


    }



    return (
        <div className="login-page">
            <h1 className="login-title"> TripStack</h1>

            <div className="login-container">

                <div className="form-options">
                    <button
                        type="button"
                        className={activeForm === "login" ? "selected" : ""}
                        onClick={() => setActiveForm("login")}
                    >
                        Log In
                    </button>

                    <button
                        type="button"
                        className={activeForm === "signup" ? "selected" : ""}
                        onClick={() => setActiveForm("signup")}
                    >
                        Sign Up
                    </button>
                </div>


                {activeForm === "login" && (
                    <>
                        <h2> Sign in</h2>
                        <p> Please log in to your account. </p>

                        <p>{message}</p>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="email"> Email Address</label>
                                <input type="email" id="email" placeholder="Enter your email"
                                    value={email} onChange={(e) => setEmail(e.target.value)} />

                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <input type="password" id="password" placeholder="Enter your password"
                                    value={password} onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <button type="submit">Sign in</button>

                        </form>
                    </>

                )}

                {activeForm === "signup" && <SignUpPage />}
            </div>



import {useState} from "react";


function LoginPage() {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [message, setMessage] = useState("");
   const [activeForm, setActiveForm] = useState ("login");
  



async function handleSubmit(e) {
    e.preventDefault();

    const response = await fetch("http://localhost:3000/api/auth/login", {
        
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify ({
            email: email,
            password: password,
        }),


    });

    const loginResult = await response.json();

    if (response.ok) {
        setMessage(loginResult.message);

    } else {
        setMessage(loginResult.message);
    }


}


   
    return (
        <div className="login-page">
        <h1 className="login-title"> TripStack</h1>
       
       <div className="login-container">
     
     <div className="form-options">
    <button
        type="button"
        className={activeForm === "login" ? "selected" : ""}
        onClick={() => setActiveForm("login")}
    >
        Log In
    </button>

    <button
        type="button"
        className={activeForm === "signup" ? "selected" : ""}
        onClick={() => setActiveForm("signup")}
    >
        Sign Up
    </button>
</div>


        {activeForm === "login" && (
            <>
        <h2> Sign in</h2>
       <p> Please log in to your account. </p>

        <p>{message}</p>
       <form onSubmit={handleSubmit}>
       <div className="form-group">
        <label htmlFor="email"> Email Address</label>
        <input type="email"  id="email" placeholder="Enter your email" 
        value={email} onChange={(e) => setEmail(e.target.value)} />
    
       </div>

       <div className="form-group">
       <label htmlFor= "password">Password</label>
       <input type="password" id="password" placeholder="Enter your password"
       value={password} onChange={(e) => setPassword(e.target.value)}
       />
       </div>

       <button type="submit">Sign in</button>

       </form>
       </>

        )}

        {activeForm === "signup" && <SignUpPage />} 
       </div>

       
        
        </div>

    );

}

export default LoginPage;