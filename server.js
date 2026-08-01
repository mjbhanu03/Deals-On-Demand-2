const express = require('express')
const app = express()
const env = require('dotenv')
const db = require('./Config/db')
const authV1 = require('./Routes/v1/auth.routes')
const dealsV1 = require('./Routes/v1/deals.routes')
const userV1 = require('./Routes/v1/user.routes')
env.config()  

app.use(express.json())
app.use('/auth/v1', authV1)
app.use('/deals/v1', dealsV1)
app.use('/user/v1', userV1)

try{
  app.listen(process.env.PORT)
  db.query('select 1')
  console.log('Server is running')
}catch(error){
  console.log(error)
}