
const express = require('express');
const productRoutes = require("./routes/products");
const app = express();

app.use(express.json());
app.use("/api/products", productRoutes);


app.get('/api/version', (req,res)=>{
  res.json({version:'1.0.0'});
});

module.exports = app;
