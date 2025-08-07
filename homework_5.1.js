// "use strict"

function pow(x,y) {
    let result = 1;
    for (let i = 0; i < y; i++){
        result = result * x;
    }
    return result;
}
console.log("Результат функції pow = " + pow(2,3));