/**
 * Basic loops in JS
 */
function basLoops() {
    let i = 100;
    for (; ;) {
        if (i >= 1) {
            console.log("Log(" + i + ")=" + Math.log(i));
        } else {
            break;
        }
        i--;
    }
    console.log("*".repeat(50));
    let j = 0;
    while (j < 101) {
        console.log("Sqrt(" + j + ")=" + Math.sqrt(j));
        j++;
    }

    console.log("*".repeat(50));
    let k = 0;
    do {
        console.log("Sqr(" + k + ")=" + Math.pow(k, 2));
        k++;
    } while (k < 101);
}

/**
 * Function to understand the basic data types of js
 */
function dtTypes() {
    //core data types of javascript
    let a = -10.747474747; //number
    let b = 'Hello Iam String'; //string
    let c = true; //boolean
    let d = null; //null
    let e; //undefined
    let f = { id: 1222, name: 'satish' }; //object
    let g = Symbol("a"); //Symbol
    let h = BigInt("122222222222222222233434556666777"); //BigInt
    console.log(typeof (a));
    console.log(typeof (b));
    console.log(typeof (c));
    console.log(typeof (d));
    console.log(typeof (e));
    console.log(typeof (f));
    console.log(typeof h);
}

/**
 * Type declarations in JS
 */
function varsDeclrs() {
    var a = 10;
    let b = 21;
    const c = 99; //whose value is read only
    // c = 888;
    console.log(c);

    for (let i = 0; i < 100; i++) {
        console.log(i);
    }
}
// console.log(i);