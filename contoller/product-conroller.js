const mysql = require('mysql2')

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'my_db_express'
})

connection.connect()

const {verifyToken} = require ('../util/jwt-token');


const saveProduct = (req,res)=>{

  const authHeader = req.headers['authorization'];
  const token = authHeader.split(' ')[1];

  const isVerified = verifyToken(token);

  if(isVerified){
    connection.query('insert into products (name,description) values (?,?)',[req.body.name , req.body.description], 
      (err, rows) => {
      if (err) throw err
    
      res.send(rows);
    })
  }
  else{
    return res.status(400).json({ 
      error: 'Verification Failed!' 
    });
  }
  
      // connection.end()
}

const getProductById = (req,res)=>{
  connection.query('SELECT * FROM products WHERE id = ?;',[req.params.id], 
    (err, rows) => {
    if (err) throw err
  
    res.send(rows);
  })
  
  // connection.end()
}

const updateProduct = (req,res)=>{
  connection.query('UPDATE products SET name = ?, description = ? WHERE id = ?',[req.body.name , req.body.description, req.params.id], 
    (err, rows) => {
    if (err) throw err
  
    res.send(rows);
  })
  
  // connection.end()
}

const deleteProduct = (req,res)=>{
  connection.query('DELETE FROM products WHERE id = ?',[req.params.id], 
    (err, rows) => {
    if (err) throw err
  
    res.send(rows);
  })
  
  // connection.end()
}

const getAllProducts = (req,res)=>{
  connection.query('SELECT * FROM products', 
    (err, rows) => {
    if (err) throw err
  
    res.send(rows);
  })
  
  // connection.end()
}


const saveUploadedFile = (req,res)=>{
  connection.query('UPDATE products SET fileName = ?, filePath=? WHERE id = ?',[req.file.filename,req.file.path ,req.params.id], 
    (err, rows) => {
      // console.log(req.file);
      
    if (err) throw err
  
    res.send(rows);
  })
  
}


module.exports = {
    saveProduct,
    getProductById,
    updateProduct,
    deleteProduct,
    getAllProducts,
    saveUploadedFile
}