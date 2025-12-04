const express = require('express');
const app = express();
const { Worker } = require('worker_threads');


const Thread_Count = 4;



// Function for creating worker thread

function createWorker() {
    return new Promise((resolve, reject) => {
        const worker = new Worker('./worker-optimized.js', {
            workerData: {
                thread_count: Thread_Count
            }
        });

        // listen for message from worker thread
        worker.on('message', (data) => {
            resolve(data);
        });

        //listen to error event
        worker.on('error', (err) => {
            reject(`There was an error in worker thread: ${err}`);
        });

    })
}

app.get("/non-blocking", (req, res) => {
    // non blocking code 
    res.send("This is non blocking response");

}); 


app.get("/blocking", async(req, res) => {
    // blocking code 
    const workerPromises = [];

    for (let i = 0; i < Thread_Count; i++) {
        workerPromises.push(createWorker());
    }

    const threadResults = await Promise.all(workerPromises);
    const totalresults=threadResults[0]+threadResults[1]+threadResults[2]+threadResults[3];
console.log(totalresults);
    res.send(`This is blocking response with sum: ${totalresults}`);

});

app.listen(3011, () => {
    console.log("Server is running on port 3011");
});
