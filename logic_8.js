
function b(a) {
if(a!==isNaN){
return "put valid number"
}
    if (a % 4 === 0 && a % 100 !== 0) {
        return true;
    } else if (a % 400 === 0) {
        return true;
    } else {
        return false
    }
}

console.log(b("dhcs"));