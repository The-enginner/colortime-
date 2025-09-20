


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

