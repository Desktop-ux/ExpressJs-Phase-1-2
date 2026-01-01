

const express = require('express')

const app = express()
const useroutes = require('./routes/userouter')


app.use(express.json())


app.get("/" ,(req , res)=>{
    res.send("Products")
})

app.use("/api/products" , useroutes)


app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message,
  });
});


app.listen(5000 , ()=>{
    console.log('✅ Server is running on http://localhost:5000');
})