//Normal function syntax
function f1() {
    console.log("First");
}
f1();
//Anonymous function syntax
const f2 = function () {
    console.log("Second");
}
f2();
//Arrow function
const f3 = () => {
    console.log("Third");
}
f3();
//write a function to calc root of a number
const calRoot=(a)=>Math.sqrt(a);
//less verbose
console.log(calRoot(2));
//self calling function or self executing function
//IIFE(Immediately instantiable function expression)
(
    function (q) {
        console.log("Iam calling myself with param "+q);
    }
)(21);
console.log("*".repeat(50));
(
    function (a) {
        console.log('The param passed '+a);
    }
)(
    (function () {
        return 21;
    })()
);
console.log("*".repeat(50));
(
    function (a) {
        console.log("The value is " + a);
    }
)('Satish');
console.log("*".repeat(50));
var aa = (function () {
    return 21;
})();
console.log(aa);
//typescript
//electron=desktop lib of js
//Function Constructor
const myFun = new Function('a', 'b','c', 'return a+b+c');
console.log(myFun(1, 2, 3));
const aFun = new Function('a', 'return Math.sqrt(a)');
console.log(aFun(2));
function faLOg10(a) {
    return Math.log10(a)
}
const falog10 = new Function('a', 'return Math.log10(a)');
//Which language allows you to create an object without a class
let obj = {id:21,name:"satish",email:"sat@yahoo.com"};//JSON
console.log(obj);
console.log(typeof obj);
//Constructor function
function Cars(name, brand) {
    this.name = name;
    this.brand = brand;
}
const aab = new Cars('Octavio', 'Skoda');
console.log(aab);
//Anonymous function notation to create constructor function
const Books = function (name, author) {
    this.name = name;
    this.author = author;
}
const booka = new Books('Elephant song', 'Wilbur Smith');
console.log(booka.name + " " + booka.author);//1
console.log(booka["name"] + " " + booka["author"]);//2
console.log(JSON.stringify(booka));//3
for (const key in booka) {//4
    console.log(booka[key]);
}
console.log("*".repeat(50));
for (const key in aab) {
    console.log(key + " " + aab[key]);
}






