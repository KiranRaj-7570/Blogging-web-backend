const express = require('express')
const mongoose = require('mongoose')
const cookieParser = require("cookie-parser");

const path = require('path')
const UserRoutes = require('./routes/userRoutes')
const BlogRoutes = require('./routes/blogRoutes')
const PORT = 3000
const URI = "mongodb+srv://kiran7570:kiran7570pass@cluster0.focme8h.mongodb.net/BlogsDB?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(URI).then(()=>{
    console.log('Connected to Database');
    app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}/`);
})
}).catch((err)=>{
    console.log(err.message);
})

const app = express()
app.use(cookieParser());
app.use(express.json())
app.use(express.urlencoded({extended : true}))

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', UserRoutes)
app.use('/', BlogRoutes)

