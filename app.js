
const express = require('express');
const app = express();
app.use(express.json());

app.get('/api/version', (req,res)=>{
  res.json({version:'1.0.0'});
});

module.exports = app;
