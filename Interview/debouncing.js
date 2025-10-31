// function debouncing(search,timeDelay){
//     let clearTimer;
//     return function(query){
//         clearTimeout(clearTimer);
//       clearTimer =  setTimeout(() => { 
//             search(query);
//         }, timeDelay);
//     }
// }

// const search = (query)=>{
//     console.log(`Searching for `,query);
//      document.getElementById("output").innerText = `Searching for: ${query}`;
// }

// let debounefunction = debouncing(search,2000);
// debounefunction("j");
// debounefunction("ja");
// debounefunction("jav");
// debounefunction("java");
// debounefunction("javasc");
// debounefunction("javascr");
// debounefunction("javascri");
// debounefunction("javascrip");
// debounefunction("javascript");














// function debouncing(search, timeDelay) {
//     let clearTimer;
//     return function (query) {
//         clearTimeout(clearTimer);
//         clearTimer = setTimeout(() => {
//             search(query);
//         }, timeDelay);
//     }
// }

// const search = (query) => {
//     console.log("Sear", query);
//     document.getElementById("output").innerText = `Searching for: ${query}`;
// }

// let debounceFunction = debouncing(search, 2000);


// document.getElementById("inputBox").addEventListener("input", (e) => {
//     debounceFunction(e.target.value);
// });
