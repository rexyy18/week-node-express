const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT;
app.use(express.json());

app.use((req , res , next) => {
    console.log(`${req.method} ${req.url} - ${new Date()}`)
    next()
});

app.use(express.static(path.join(__dirname , 'public')));

app.get('/' , (req , res) =>{
    res.send("My Week 2 API")
});

app.post('/user' , (req , res) => {
    const {name , email} = req.body;
    if (!name || !email) return res.status(400).json({error : "Missing data"});
    res.status(200).json({message: `Hello ${name}`})
});

app.get('/user/:id' , (req , res) => {
    const id = req.params.id;
    res.send(`User ${id} profile`)
});

app.get('/forms' , (req , res) => {
    res.sendFile(path.join(__dirname ,'public' , 'index.html'))
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});


app.listen(5000 , () => {
    console.log("API live on port 5000")
})
