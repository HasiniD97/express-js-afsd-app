const mysql = require('mysql2')

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'my_db_express'
})

connection.connect()

const {generateToken} = require ('../util/jwt-token');

// User Registration
const registerUser = (req,res)=>{

    const encodedPW = Buffer.from(req.body.password).toString("base64");


    connection.query('insert into users (username, email , password) values (?,?,?)',[req.body.username , req.body.email , encodedPW], 
        (err, rows) => {
        if (err) throw err
      
        res.send(rows);
      })
      
      // connection.end()
}


// User Login
const userLogin = (req,res)=>{
  connection.query('SELECT username, password FROM users WHERE username = ?',[req.params.username], 
    (err, rows) => {
      console.log(rows[0].password);
      
        const decodedPW = Buffer.from(rows[0].password, "base64").toString( "utf8");
        
    if (err) {
        throw err
    }
    else if(decodedPW==req.params.password){

            res.send("Token:"+ generateToken(rows[0].username)); 
    }
    else {
        return res.status(400).json({ 
            error: 'Username/Password incorrect' 
          });
    }
  
    // res.send(rows); 
  })
  
  // connection.end()
}


module.exports = {
    userLogin,
    registerUser
}