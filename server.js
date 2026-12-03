const express = require("express");
const app = express();
const port = process.env.PORT || 4000;
app.use(express.static("Frontend"))
app.listen(port,function(){
    console.log("Server is running on : http://localhost:"+port);
})