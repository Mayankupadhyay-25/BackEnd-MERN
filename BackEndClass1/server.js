//step1: creat a folder
//step2: move into the folder 
//step3: npm init -y
//step4: in vs code open that folder
//step5: npm i express 
//step6: creat server.js file

//Server Initilization
const express = require ('express');
const app = express();

//use to parse request Body in Express
const bodyParser = require ('body-parser');


//speciafically parse JOSN and add it to the request.Body object
app.use (bodyParser.json());

//activate our server on 3000 port 
app.listen (3000, () =>{
    console.log("server is reaning on the port no. 3000")
});

//Route creation
app.get('/',(req,res) => {
    res.send('hello je , how are you');
})

app.post('/speiderman/hero',(req,res)=>{
    const {name, people} = req.body;
    console.log (name);
    console.log(people);
    res.send ('people love speiderman')

})
const mongoose = require ('mongoose'); 
   
mongoose.connect('mongodb://localhost:27017/mydatabase', {
   
})
 
.then(() => {console.log('Connected to MongoDB')})
    .catch( (error) => {console.log(first)})
    
