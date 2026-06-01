import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import db from '../db.js';



//register

export const register = async(req, res) => {
    const { name, email, password } = req.body;
    if(!name || !email || !password) return res.status(400).json("All fields are required");

    const insert="INSERT INTO users (name,email,password) VALUES(?,?,?)";
    const hashedPassword = bcrypt.hashSync(password, 10);
    db.query(insert,[name,email,hashedPassword],(err,result)=>{
           if(err) return res.status(500).json({Error: err.message});
                return  res.status(200).json({Message: "User registered successfully"})
    })}
//login

export const login = (req, res) => {
    const { email, password } = req.body;
    const select = "SELECT * FROM users WHERE email=?";
    db.query(select, [email], async (err, result) => {
        if (err) return res.status(500).json({Error: err.message});
        if (result.length === 0) return res.status(404).json({Error: "User not found"});
        const user = result[0];
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) return res.status(500).json({Error: err.message});

            if (!isMatch) return res.status(400).json({Error: "Invalid password"});

            const token = jwt.sign({ id: user.id, email: user.email }, "secretkey", { expiresIn: '1h' });
            return res.status(200).json({Message: "Login successful", token });
        }   )
    })
}