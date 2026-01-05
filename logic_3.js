function area(length,width){
    if(length<=0){
        throw new RangeError("put a valid length value")
    }

    if(width<=0){
        throw new RangeError("put a valid width value")
    }
    const rect=length*width;
    console.log(rect)
}
area(5,3)
area(0,5)