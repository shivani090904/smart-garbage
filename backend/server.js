const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("frontend"))

let bins = [

{ id:1, name:"Manikbandar", lat:18.6801, lng:78.0941, level:30 },

{ id:2, name:"Kanteshwar", lat:18.6738, lng:78.1002, level:60 },

{ id:3, name:"Bus Stand", lat:18.6722, lng:78.0958, level:90 },

{ id:4, name:"Railway Station", lat:18.6691, lng:78.0995, level:40 },

{ id:5, name:"Mubarak Nagar", lat:18.6765, lng:78.1023, level:70 },

{ id:6, name:"Gangasthan", lat:18.6784, lng:78.0912, level:20 }

];

app.get("/bins",(req,res)=>{
res.json(bins);
});

setInterval(()=>{

bins.forEach(bin=>{
bin.level = Math.floor(Math.random()*100);
});

},5000);

app.listen(3000,()=>{
console.log("Server running on port 3000");
});