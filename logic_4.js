// function e(num){

//     if(num%2===0){
//         console.log("even")
//     }else{
//         console.log("odd")
//     }
// }
// e(4)
// e(3)

let num = 3;

switch (num % 2) {
    case 0:
        console.log("Even number");
        break;
    case 1:
        console.log("Odd number");
        break;
    default:
        console.log("Invalid input");
}
