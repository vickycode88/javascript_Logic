// function a (al){
//     let vowel="aeiouAEIOU";
//     let count=0;
//     let ch=""
//     for(i=0;i<al.length;i++){


//        if(vowel.includes(al[i])){
//             count++
//             ch+=al[i]
//         }

//         // if(vowel.includes(al[i])){
//         //     count++
//         // }


//     }
//     return {count: count,
//         ch : ch
//     };

// }

// console.log(a("banana"))

function a(al) {

    let s = ""

    for (i = 0; i < al.length; i++) {
        if (al[i] !== " ") {

            s += al[i]
        }
    }
    let vowel = "aeiouAEIOU";
    let count = 0;
    let char = 0;
    for (i = 0; i < s.length; i++) {

        if (vowel.includes(s[i])) {
            count++

        }
        else if(!vowel.includes(s[i])) {
            char++
        }


    }
    return { count, char }

}

console.log(a("heLlo world"))
