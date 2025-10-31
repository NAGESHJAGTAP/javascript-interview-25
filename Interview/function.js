
// //****1) outer function and inner function


// function outer(){
//     var a=10;
     
    
//     function inner(){
//     var b=20;
//     console.log(a+b);
    
// }
// return inner;
// }


// // var getsum = outer();

// // var num = getsum();

// // console.log(nums());

// console.log(inner())










// // Highter function 

// // 1)

// function greet(name) {
//   console.log("Hello " + name);
// }

// function processUser(callback) {
//   let user = "Nagesh";
//   callback(user);
// }

// processUser(greet);






// // 2)

// function multiply(x) {
//   return function(y) {
//     return x * y;
//   };
// }
// let double = multiply(2);
// console.log(double(5)); 






// // 3)  map

// let num = [1, 2, 3, 4];
// let doub = num.map(x => x * 2);
// console.log(doub); 





// // // 4) filter
// // let numbers = [1, 2, 3, 4, 5, 6];
// // let even = numbers.filter(num => num % 2 == 0);
// // console.log(even); 






// // // 5) reduce

// // let numbers = [1, 2, 3, 4];
// // let sum = numbers.reduce((total, num) => total + num, 0);

// // console.log(sum); 



// // // 6) forEach

// // let fruits = ["apple", "banana", "cherry"];
// // fruits.forEach(fruit => console.log(fruit));




// // 7) sort
// let arr = [5, 3, 8, 1];
// arr.sort((a, b) => a - b);
// console.log(arr);




