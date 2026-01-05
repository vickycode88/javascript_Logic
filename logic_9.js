let a =222;

// let sum =0

// while(a>0){
//    let  d=a%10;
//     sum=sum+d;
//     a=Math.floor(a/10);
// }
// console.log(sum)


let c = a.toString();
console.log(c)
let s = c.split('')
console.log(s)
let sum=0;
s.forEach((n)=>{
    // console.log(n)
    sum=sum+parseInt(n)
})

console.log(sum)

