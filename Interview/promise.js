// new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve('done');
//   }, 1000);
// }).then(result => {
//   console.log(result);
// });






// let newPromise = new Promise((resolve, reject) => {
//     reject("promise is rejected");
// });
// console.log(newPromise);

// newPromise.catch((error)=> console.log(error))







// let gotjob = true;

// let myPromise = new Promise (resolve, reject) {
//     if (gotjob) {
//         resolve("Got the job!");
//     }else{
//         reject("Failed to get the job.");
//     }
// };

// myPromise.then((res)=> console.log(res)).then((err)=> console.log(err));








 
// let even=true;
// let mypromise = new Promise((resolve, reject) => {
//     if (even) {
//         resolve("number is even");
//     } else {
//         reject("number is odd");
//     } 
// });

// mypromise.then((res) => console.log(res)).catch((err) => console.log(err));














function orderFood() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Food ordered");
      resolve();
    }, 5000);
  });
}

function readyFood() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Food is ready");
      resolve();
    }, 10000);
  });
}

function orderComplete() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Food delivered");
      resolve();
    }, 7000);
  });
}





// orderFood()
//   .then(() => readyFood())
//   .then(() => orderComplete())
//   .catch((err) => console.log(err));



async function orderProcess(){
    await orderFood();
    await readyFood();
    await orderComplete();
}
orderProcess();