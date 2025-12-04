 const {parentPort,workerData} = require('worker_threads');
 // parentport is an object that allows communication between main thread and worker thread
 
 // blocking code
 let sum=0;
    for(let i=0;i<10000000000/workerData.thread_count;i++){
        sum++;
    }

    parentPort.postMessage(sum);   // send the result back to main thread 