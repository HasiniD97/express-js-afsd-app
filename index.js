const express = require('express')
const app = express()
const port = 3000
const productRoute = require ('./routes/product-route')
const userRoute = require ('./routes/user-route')

// parse application/x-www-form-urlencoded
app.use(express.urlencoded())

// parse application/json
app.use(express.json())

app.use('/api/v1/product', productRoute)
app.use('/api/v1/user', userRoute)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})














// //other privious learnings------------------------------------


// // parse application/x-www-form-urlencoded
// app.use(express.urlencoded())

// // parse application/json
// app.use(express.json())

// app.get('/', (req, res) => {
//   console.log(req.body.name);
  
//   res.send('Hello,I received Name 4')
// })


// // path variable
// app.get('/get_by_id/:id', (req, res) => {
//   console.log(req.params.id);
  
//   res.send('Hello,I received ID')
// })

 

// app.post('/', (req, res) => {
//   res.send('Hello Saving!')
// })

// app.post('/save_more', (req, res) => {
//   res.send('Hello Saving Moreeeee!')
// })


// app.put('/', (req, res) => {
//   res.send('Hello Put!')
// })

// app.delete('/', (req, res) => {
//   res.send('Hello Deleting.....')
// })
