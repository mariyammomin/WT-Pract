const mysql = require("mysql");
// Create connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "testdb"
});
// Connect to database
db.connect(function(err) {
    if(err){
        console.log("Connection Failed");
    } 
    else {
        console.log("Connected to MySQL Database");
    }
});
       