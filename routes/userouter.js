const express = require('express')

const router = express.Router()
const auth = require("../middlwares/auth")

router.get("/", (req , res)=>{
    res.status(200).json({message : "all"})
})

router.get("/:id" , (req , res)=>{
    res.json({message : req.params.id})
})

router.post("/", auth, (req, res) => {
  const { name, price } = req.body;
  res.status(201).json({
    message: `Product ${name} created with price ${price}`
  });
});

router.get("/error/demo", (req, res, next) => {
  const err = new Error("Something went wrong");
  next(err);
});


module.exports = router