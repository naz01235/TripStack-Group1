const { pool } = require("../../db-connection");
const bcrypt = require("bcrypt");



exports.registerUser = async (req, res) => {
    const {name, email, password} = req.body;
 
    if (!name || !email || !password) {
        return res.status(400).json ({
            message: "Please provide your name, email and password",
        } );
    }

    const emailCleanedVersion = email.trim().toLowerCase();

if (password.length < 8) {
    return res.status(400).json ({
        message: "Password must be at least 8 characters long.",
    });
}

const passwordHash = await bcrypt.hash(password,10);

const [existingUsers] = await pool.promise().query (
    "SELECT * FROM users WHERE email = ?", [emailCleanedVersion]

);

if (existingUsers.length > 0){
    return res.status(409).json ({
        message: "An account with this email already exists."
    } );
}

const [result] = await pool.promise().query(
    "INSERT INTO users (name, email, password_hash) VALUES (?,?,?)",
    [name, emailCleanedVersion, passwordHash]
);

return res.status(201).json ({
    message: "Account created successfully!",
    userId: result.insertId,

});

};


exports.loginUser = async (req, res) => {
   const {email, password} = req.body;

   if (!email || !password) {
        return res.status(400).json ({
            message: "Please provide your email and password",
        });
   }

   const emailCleanedVersion = email.trim().toLowerCase();
  
   const [existingUsers] = await pool.promise().query (
    "SELECT * FROM users WHERE email =?",
    [emailCleanedVersion]
   );


if (existingUsers.length === 0) {
    return res.status(401).json ({
        message: "Invalid email or password.",

    });
}


const user = existingUsers[0];
const passwordMatch = await bcrypt.compare(
    password, user.password_hash
);



if (!passwordMatch) {
    return res.status(401).json ({
        message: "Invalid email or password.",
    });
}


return res.status(200).json ({
    message: "Login has been successful",
    userId: user.user_id,
    name: user.name,
});

}
