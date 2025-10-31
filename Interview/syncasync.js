// setTimeout(()=>{
//     console.log("Hello student")
// }, 1000);

// setTimeout(()=>{
//     console.log("welcometo javascript")
// }, 2000);


// setTimeout(()=>{
//     console.log("let a")
// }, 3000);










// function wash(dry){
// setTimeout(()=>{
//     console.log("cloth wash complete")
//     dry();
// }, 7000);
// }


// function dry(){
// setTimeout(()=>{
//     console.log("dry cloth")
// }, 5000);
// }



// function iron(){
// setTimeout(()=>{
//     console.log("iron complete")
// }, 3000);
// }


// wash(() => {
//     dry(()=>{
//         iron();
//     })
// });










function order(readyFood){
setTimeout(()=>{
    console.log("food order")
    readyFood();
}, 5000);
}

function readyFood(orderComplete){
setTimeout(()=>{
    console.log("food ready")
    orderComplete();
}, 10000);
}


function orderComplete(){
setTimeout(()=>{
    console.log("food deliver")
}, 7000);
}

order(() => {
    readyFood(() => {
        orderComplete();
    }); 
})


            ;











// function green(){
// setInterval(()=>{
//     console.log("green signal")
// }, 5000);
// }

// function yellow(){
// setInterval(()=>{
//     console.log("yello signal")
// }, 2000);
// }

// function red(){
// setInterval(()=>{
//     console.log("red signal")
// }, 3000);
// }

// green();
// yellow();
// red();








// let arr = ["green", "yellow", "red"];
// let i = 0;

// setInterval(() => {
//   console.log(arr[i]); 
//   i = (i + 1) % arr.length; 
// }, 5000);







// let arr1=[2000, 5000, 3000];
// let arr=["green", "yellow", "red"];
// let i=0;

// setInterval(()=>{
//     console.log(arr[i]);
//     i=(i+1)%arr.length;
// }, arr1[i]);








// most importent interview question

// for(let i=0; i<6; i++){
//     setTimeout(()=>{
//         console.log(i);
//     },i*100)
// }






// for(var i=0; i<6; i++){
//     setTimeout(()=>{
//         console.log(i);
//     },i*100)
// }





// for(var i=0; i<6; i++){
//     setTimeout(()=>{
//         console.log(i);
//     },0)
// }



