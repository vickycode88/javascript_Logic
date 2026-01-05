// let a = "level";

// let rev = "";

// for(i=a.length-1;i>=0;i--){
//     rev=rev+a[i]
// }
// if(rev===a){
//     console.log("palindrome")
// }else{
//     console.log("not palindrome")
// }


// function a(arr) {

//     let rev = "";

//     for (i = arr.length - 1; i >= 0; i--) {
//         rev = rev + arr[i]
//     }
//     if (rev === arr) {
//         return true;
//     } else {
//         return false;
//     }

// }

// console.log(a("madam"))

// new method to check string palindrome
// function a(arr) {

//     for (i = 0; i <= arr.length / 2; i++) {
//         if (arr[i] !== arr[arr.length - 1 - i]) {
//             return false
//         }
//     }
//     return true;
// }

// console.log(a("madam"));

function a(arr) {
    arr = arr.toLowerCase();
    let start = 0;
    let end = arr.length - 1
    for (start, end; start < end; start++, end--) {
        if (arr[start] !== arr[end]) {
            return false;
        }
    }
    return true;
}

console.log(a("madam"))
console.log(a("Madam"))