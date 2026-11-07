import {useState} from "react";

function SignUp () {
   const [message, setMessage] = useState("");
   const [name, setName] = useState("");
   const [email,setEmail] = useState("");
   const [password, setPassword] = useState("");
    
   async function handleSubmit(e) {
    e.preventDefault();


    const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify ({
            name: name,
            email: email,
            password: password,
        }),
    });

    const signUpResult = await response.json();


    if (response.ok) {
        setMessage(signUpResult.message);
    } else {
        setMessage(signUpResult.message);
    }



   }


   return (
        <div>
            <h2>Create an account</h2>
            <p>{message}</p>

        <form onSubmit={handleSubmit}>
<div className = "form-group">
<label htmlFor = "name"> Name </label>
<input type="text" id="name" placeholder="Enter your name" value={name} onChange={(e) => setName (e.target.value)} />

</div>

<div className="form-group">
    <label htmlFor="email"> Email adress</label>
    <input type="email" id="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail (e.target.value)} />
</div>


<div className="form-group">
  
   <label htmlFor="password"> Password </label>
    <input type="password" id="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />


</div>

<button type="submit">Sign Up</button>

        </form>
        
        </div>
    );



}

export default SignUp;