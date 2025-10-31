// let promise = new Promise((resolve, reject) => {
//     let success = true;
//     if (success) {
//         resolve("Promise resolved successfully!");
//     } else {
//         reject("Promise rejected.");
//     }
// });
// // console.log(promise);

// promise
// .then((message)=>{
//     console.log(message);
// })

// .catch((error)=>{
//     console.log(error);
//     console.log("error handled")
// })
// .finally(()=>{
//     console.log("promise completed")
// })










// fetch("https://jsonplaceholder.typicode.com/posts/1")
// .then((responce)=>{
//     return  responce.json().then((data)=>{
//         console.log(data);
//     })
// })
// .catch((error)=>{
//     console.log("error", error);
//     console.log("error handled");
// })
// .finally(()=>{
//     console.log("fetch completed");
// });









// Promise.all([
//     fetch("https://jsonplaceholder.typicode.com/posts/1").then(res=>res.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts/2").then(res=>res.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts/3").then(res=>res.json()) 
// ])
// .then((data)=>{
//     console.log("all fetch api", data);
// })

// .catch((error)=>{
//     console.log("error", error);
// })









// Promise.allSettled([
//     fetch("https://jsonplaceholder.typicode.com/posts/1").then(res=>res.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts/2").then(res=>res.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts/3").then(res=>res.json()) 
// ])
// .then((data)=>{
//     console.log("all data done", data);
// })
// .catch((error)=>{
//     console.log("error", error);
// })











// Promise.race([
//     fetch("https://jsonplaceholder.typicode.com/posts/1").then(res=>res.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts/2").then(res=>res.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts/3").then(res=>res.json()) 
// ])
// .then((data)=>{
//     console.log("all data done", data);
// })
// .catch((error)=>{
//     console.log("error", error);
// })






// Promise.any([
//     fetch("https://jsonplaceholder.typicode.com/posts/1").then(res=>res.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts/2").then(res=>res.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts/3").then(res=>res.json()) 
// ])
// .then((data)=>{
//     console.log("all data done", data);
// })
// .catch((error)=>{
//     console.log("error", error);
// })












async function getData(){
    try{
        const responce = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const data =await responce.json();
        console.log(data);
    }catch(error){
        console.log("error", error);
    }finally{
        console.log("fetch completed");
    }
}
getData();










// new Promise((resolve, reject)=>{
//     resolve(2);
// }).then((num)=>{
//     console.log(num);
//     return num*2;
// }).then((num)=>{
//     console.log(num);
//     return num*2;
// }).then((num)=>{
//     console.log(num);
// });