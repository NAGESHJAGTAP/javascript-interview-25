// string methode
// 1) charAt()
// let str="nagesh";
// console.log(str.charAt(1))



// 2) substring
// let str="nagesh";
// console.log(str.substring(1,3))


// 3) substr
// let str="nagesh";
// console.log(str.substr(1,3))


// 4) replace
// let str="nagesh";
// console.log(str.substr("nagesh", "hii"))
// str =str.substr("nagesh", "hii")
// console.log(str)



// 5) toUppercase()
// let str="nagesh";
// str.toUpperCase()
// console.log(str)


// 6) toLowercase()
// let str="Nagesh";
// str.toLowercase()
// console.log(str)


// 7) trim()




// 8) split()
// string to arr convert




// 9) join
// arr to string convert




// 10) sort
// let str ='nagesh';
// str= str.split('');
// console.log(str.sort());




// 11) localeCompare
// let str ='nagesh';
// str= str.split('');
// console.log(str.sort((a,b)=>a.localeCompare(b)));



// 12) template Lit
// let a=5;
// let b=10;
// console.log(`value a ${a} and value b ${b}`)



// 13) serch string char
// let str = "Hello World!";
// console.log(str.search("world"))



// 14) match
// let str = "Hello World!";
// console.log(str.match(/o/g))




// 15) 








// Q) reverse string using two pointer without using the inbuilt function
// let str = "hello";
// let reversed = "";
// for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
// }
// console.log(reversed);





// Q) check a palindrome or not string
// let str = "madam";
// let isPalindrome = true;
// for (let i = 0; i < str.length / 2; i++) {
//     if (str[i] !== str[str.length - 1 - i]) {
//         isPalindrome = false;
//         break;
//     }
// }
// console.log(isPalindrome);




Q) find the frequince of each charcter
let str = "aaabbc";
let frequency = {};
for (let i = 0; i < str.length; i++) {
    let char = str[i];
    frequency[char] = (frequency[char] || 0) + 1;
}
console.log(frequency);
