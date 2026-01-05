// function a(num,b){
//     return num**b;
// }

// console.log(a(5,4))


// Loop Approach

function a(num,b){
    let res=1;
    for(i=1;i<=b;i++){
        res=res*num

    }
    return res
}

console.log(a(5,4));

console.log(a(2,3));