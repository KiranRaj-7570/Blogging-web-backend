const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require('../models/user.model');
const Blog = require('../models/blog.model');

const JWT_KEY = "mysecretkey";


exports.PostSignup = async (req, res) => {
    try{
        const checkUser = await User.findOne({email:req.body.email})
        if(checkUser){
            return  res.status(400).json({ error: "User already exists" });
        }
        const newUser = new User(req.body);
        const hashedPassword = await bcrypt.hash(newUser.password,10)
        newUser.password = hashedPassword
        const savedUser = await newUser.save()

        const token = jwt.sign({id: savedUser._id, name:savedUser.name,email: savedUser.email}, JWT_KEY, {expiresIn: '1h'})
        res.cookie("token", token, {httpOnly: true, maxAge: 3600000})

        res.json({ message: "User registered successfully", user: {name: savedUser.name}, token: token });
        
    }
    catch(err)
    {
        console.log(err.message);
        res.send(err.message);
    }
}

exports.PostSignin = async (req, res)=>{
    try{
        const {email, password} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({ error: "Invalid Credentials" });
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({ error: "Invalid Password" });
        }
        const token = jwt.sign({id: user._id, name:user.name,email: user.email}, JWT_KEY, {expiresIn: '1h'})
        res.cookie("token", token, {httpOnly: true, maxAge: 3600000})
        res.json({ message: "User logged in successfully", user: {name: user.name}, token: token });
    }
    catch(err)
    {
        console.log(err.message);
    }
}



exports.UserLogout = (req, res) => {
    res.clearCookie("token")
    res.json({ message: "User logged out successfully" });
}