// p1
// function calucaluter(a,b,oprator){
//    if(oprator === '=') return (a+b);
//    if(oprator === '-') return (a-b);
//    if(oprator === '*') return (a*b);
//    if(oprator === '/') return (a/b);
//    }
//    console.log(calucaluter(6,6,'*'));
//    console.log(calucaluter(6,6,'-'));


// p2   
// function evenodd(a){
// if(a % 2 == 0){
//    return "even"

//  } else if   (a % 1 == 0){
//      return "odd";
//    }

// }

// console.log(evenodd(8));
// console.log(evenodd(5));

// // p3

//  console.log(bigsmall(50,50));


//  function bigsmall(b, a) {
//    if (b > a) {
//      return "bigger";
//    } else if (a > b) {
//      return "smaller";
//    } else {
//      return "equal";
//    }
//  }

//  console.log(bigsmall(50, 50)); // equal
//  console.log(bigsmall(90, 60)); // bigger
//  console.log(bigsmall(30, 70)); // smaller



//  Challenge: Simple Password Checker

// Write a function that takes a string (password) as input.

// If the password length is 8 or more characters, print "Strong password".

// If it’s less than 8 characters, print "Weak password".

// function app(string){
//    if(string.length > 8 ){
//       return "stronge passworde";
//    }
//      else {
//    return "weak passwords"
// }
// }


// console.log(app("Mo"));



let hn = document.querySelector(".empty");
let ev = document.getElementById("greeting");


let now = new Date();
// ull date & time object.
let hour = now.getHours();
// is a method (a function inside the Date object) that returns only
//  the hour from the Date object.
console.log(hour);


let min = now.getMinutes();
console.log(min);


if (hour < 12) {

    ev.textContent = "Good Morning";
    hn.style.backgroundColor="white";

} else if (hour < 18){

    ev.textContent = "Good Afternoon";
    hn.style.backgroundColor ="yellow";

}else {
  
    ev.textContent = "Good Evening";
    hn.style.backgroundColor ="red";
}
