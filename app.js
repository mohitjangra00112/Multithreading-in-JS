const express=require('express');
const app=express();    
const {Worker}=require('worker_threads');

app.get("/non-blocking",(req,res)=>{
    // non blocking code 
    res.send("This is non blocking response");

});


app.get("/blocking",(req,res)=>{
    // blocking code 

    // let sum=0;
    // for(let i=0;i<10000000000;i++){
    //     sum=sum+i;
    // }
    
const worker=new Worker('./worker.js');


// listen for message from worker thread
worker.on('message',(data)=>{
       console.log("success");
       res.status(200).send(`The sum is ${data}`);
});

//listen to error event
worker.on('error',(err)=>{
    res.status(500).send(`There was an error in worker thread: ${err}`);
});


    // res.send(`This is blocking response with sum: ${sum}`);

});

app.listen(3011,()=>{
    console.log("Server is running on port 3011");
});
