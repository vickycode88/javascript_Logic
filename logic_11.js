let a =[1,2,3,4,88,5,7,4];

let b=a[0];

for(i=1;i<a.length;i++){
    if(a[i]>b){
        b=a[i];
    }
}
console.log(b)