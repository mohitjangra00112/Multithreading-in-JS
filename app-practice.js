const express = require('express');
const app = express();
const {Worker}=require('worker_threads');


const threads=4;

function createWorker(){
    return new Promise((resolve,reject)=>{
        const worker=new Worker("./worker-practice.js",{
            workerData:{
                thread_count:threads
            }
        });
        
        //listen to worker message event

    worker.on("message",(data)=>{
        resolve(data);
    })

    //listen to error event

    worker.on("error",(err)=>{
        reject(`There was an error in worker thread: ${err}`);
    })
    })
}


app.get("/non-blocking",(req,res)=>{
    // non blocking code 
    res.send("This is non blocking response"); 
});



app.get("/blocking",async(req,res)=>{
    // blocking code
   
   const workerPromises=[];

   for(let i=0;i<threads;i++){
    workerPromises.push(createWorker());
   }

   let threadResult=await Promise.all(workerPromises);
   let total=threadResult[0]+threadResult[1]+threadResult[2]+threadResult[3]; 
   res.send(`This is blocking response with sum: ${total}`);
    
    

});



app.listen(3013,()=>{
    console.log("Server is running on port 3011");
});