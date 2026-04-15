const express = require("express"); 
const jwt = require("jsonwebtoken"); 
const app = express(); 
app.use(express.json()); 
const SECRET_KEY = "mysecretkey"; 
// Sample students data 
let students = [ 
{ id:1, name:"Alice"}, 
{ id:2, name:"Bob"} 
]; 
// LOGIN API → Generates Token 
app.post("/login", function(req,res){ 
const username = req.body.username; 
const password = req.body.password; 
if(username === "admin" && password === "1234"){ 
const token = jwt.sign({username:username}, SECRET_KEY); 
res.json({token:token}); 
} else{ 
res.json({message:"Invalid login"}); 
} 
}); 
// Middleware to verify token 
function authenticateToken(req,res,next){ 
const authHeader = req.headers["authorization"]; 
const token = authHeader && authHeader.split(" ")[1]; 
 if(!token){ 
  return res.json({message:"Token required"}); 
 } 
 jwt.verify(token, SECRET_KEY, function(err,user){ 
  if(err){ 
   return res.json({message:"Invalid token"}); 
  } 
  req.user = user; 
  next(); 
 }); 
} 
 
// Protected GET API 
app.get("/students", authenticateToken, function(req,res){ 
 res.json(students); 
}); 
 
// Protected POST API 
app.post("/students", authenticateToken, function(req,res){ 
 const newStudent = req.body; 
 students.push(newStudent); 
 res.json(newStudent); 
}); 
 
// Start server 
app.listen(3000,function(){ 
 console.log("Server running on port 3000"); 
}); 