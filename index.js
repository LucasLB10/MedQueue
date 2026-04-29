require('dotenv').config();
const express = require('express');
const route = require('./src/config/routes');
const database = require('./src/config/database')

database.authenticate();

let app = express();
app.use(express.json())

route(app);

database.sync({alter:true});



app.listen(3000, () =>{
    console.log("Server on eba :) http://127.0.0.1:3000")
})