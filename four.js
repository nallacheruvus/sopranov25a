class Cars {
    constructor(name,brand) {
        this.name = name;
        this.brand = brand;
    }
}
const car = new Cars('Punto', 'Fiat');
console.log(car.name + " " + car.brand);//1
console.log(car["name"] + " " + car["brand"]);//2
console.log(JSON.stringify(car));//3
for (const key in car) {//4
  console.log(key+" "+car[key]);
}

class Automobiles{
    _id;
    get id() {
        return this._id;
    }
    set id(value) {
        this._id = value;
    }
    _name;
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
    _brand;
    get brand() {
        return this._brand;
    }
    set brand(value) {
        this._brand = value;
    }
}

var autoA = new Automobiles();
autoA.id = 1022;
autoA.brand = 'Mercedes';
autoA.name = 'E Type';
console.log(autoA.id + " " + autoA.name + " " + autoA.brand);
for (const key in autoA) {
    console.log(key+" "+autoA[key]);
}

class AClass{
    _id;
    get id() {
        return this._id;
    }
    set id(value) {
        this._id = value;
    }
    _name;
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
    fun = function () {
        console.log("Iam from parent class");
    }
}

class BClass extends AClass{
}

const bObj = new BClass();
bObj.id = 101;
bObj.name = 'Satish';
for (const key in bObj) {
    if(key!=='fun')
   console.log(key+" "+bObj[key]);
}
bObj.fun();
console.clear();

class BasCls{
    constructor() {
        if (this.constructor === BasCls) {
            throw new Error("Cant create an object of this class");
        }
    }
    static funca = function () {
        console.log("Static function");
    }
}

// var b = new BasCls();
BasCls.funca();
