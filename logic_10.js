// let a = 2;
// let n = 1;


// for(n=1;n<=2;n++){
//     for(i=1;i<=10;i++){
//         console.log(n*i)
//     }

// }

// function t(a,b){

// for(i=1;i<=b;i++)
//     console.log(a+"*"+i+"="+a*i)
// }

// t(8,20)


function a(t, a) {
    if (Number.isInteger(t)&& Number.isInteger(a)) {
        if (t > 0 && a > 0) {

            for (i = t; i <= t * a; i = i + t) {
                console.log(i)
            }
        }else{
            throw new Error("insert positive number")
        }
    }else{
        throw new Error("valid input")
    }

}
a(3, 10);

// let a = 5
// let i = 1;
// do {
//     console.log(a*i)
//     i++
// } while (i <= 10);