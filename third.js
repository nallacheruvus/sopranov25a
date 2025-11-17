let arr = [1, 2, 3, 4, 5, true, false, 'satish', { id: 1, name: 'Shamsher' }];
console.log(arr);
for (let index = 0; index < arr.length; index++) {
    console.log(arr[index]);
}//size,data type
let arr2 = [11, 12, 13, 14, 15];
arr2.push(101);//Queue
arr2.unshift(102);//Stack
arr2.pop();//remove from the end
arr2.shift();//remove from begining
console.log(arr2);
const arr3 = Array.from([21, 22, 23, 24, 25]);
console.log(arr3);
let arr4 = [];
for (let i = 1; i < 101; i++) {
    arr4.push("Sqrt(" + i + ")=" + Math.sqrt(i));    
}
console.log(arr4.length);
//for of loop
for (const e of arr4) {
    console.log(e);
}
//for each
function prnMe(a) {
    console.log(a);
}
arr4.forEach(prnMe);
arr4.forEach(function (n) {
    console.log(n);
});
// 
arr4.forEach(n => console.log(n));
console.clear();

/**
 * 
 * @param {identifier} id 
 * @param {name of the bank} bname 
 * @param {name of the accoutn holder} aname 
 */
function BankAccount(id, bname, aname) {
    this.id = id;
    this.bname = bname;
    this.aname = aname;
    this.toString = function () {
        return this.id + " " + this.bname + " " + this.aname;
    }
}
var idArr = [1001, 2001, 3001, 4001, 5001];
var bNArr = ['ICICI', 'HDFC', 'HSBC', 'RBS', 'SBI'];
var aNArr = ['Hamid', 'Ursula', 'Ramesh', 'Rakesh', 'Haindavi'];
var baArr = [];
for (let index = 0; index < idArr.length; index++) {
    const ba = new BankAccount(idArr[index], bNArr[index], aNArr[index]);
    baArr.push(ba);
}
baArr.forEach(n => {
    console.log(n.toString());
});

