
// // Q) find smallest and lowest ele in arr in js

// let arr = [1,2,3,4,5];
// let small = arr[0];
// let larg = arr[0];
// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] < small) {
//     small = arr[i];
//   }
//   if (arr[i] > larg) {
//     larg = arr[i];
//   }
// }
// console.log( small);
// console.log(larg);









// Q) find the second largest number in an array in js

// let arr = [10, 5, 8, 12, 20, 15];
// let first = -Infinity;
// let second = -Infinity;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > first) {
//     second = first;
//     first = arr[i];
//   } else if (arr[i] > second && arr[i] !== first) {
//     second = arr[i];
//   }
// }
// console.log(second);








// Q)move all zero s to end of array in js

// let arr = [0, 1, 0, 3, 12];
// let nonZeroIndex = 0;  
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] !== 0) {
//     arr[nonZeroIndex] = arr[i];
//     nonZeroIndex++;
//   }
// }
// while (nonZeroIndex < arr.length) {
//   arr[nonZeroIndex] = 0;
//   nonZeroIndex++;
// }
// console.log(arr);




// or

// let arr =[0,1,0,3,12]
// let zero=0;
// for(let i=0; i<arr.length; i++){
//     if(arr[i] !== 0){
//         arr[zero] = arr[i]; 
//         zero++
//     }
// }
// while (zero < arr.length) {
//   arr[zero] = 0;
//   zero++;
// }
// console.log(arr);






// find a missing number in array of 1 to n simple methode 
// let arr = [1, 2, 4, 5, 6];
// let n = arr.length + 1; 
// let total = (n * (n + 1)) / 2; 
// let sum = 0;
// for (let i = 0; i < arr.length; i++) {
//   sum += arr[i];
// }
// let missingNumber = total - sum;
// console.log(missingNumber);