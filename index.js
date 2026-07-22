const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const cars = require('./cars.json');

app.get('/',(req,res) => {
    res.send('Hello');
});

app.get('/number/:nbr',(req,res) => {
    const nbr = Number(req.params.nbr);
    res.send(nbr);
});

app.get('/sum/:n1/:n2',(req,res) => {
    let {n1,n2} = req.params;
    n1 = Number(n1);
    n2 = Number(n2);
    res.send(n1+n2);
});

app.get('/cars',(req,res) => {
    res.send(cars);
});

app.get('/cars/:id',(req,res) => {
    const id = Number(parseInt(req.params.id));

    const carExist = cars.find(c => c.id === id);
    if (!carExist){
        res.json({"message" : "Car not exist"});
        return;
    }

    res.send(carExist);
    return;
});



app.listen(port,()=> {
    console.log("Server started");
});