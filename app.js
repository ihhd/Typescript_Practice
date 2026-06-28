"use strict";
// primitive types and references
// Arrays, Tuples, Enums
// Any, unknown, void,null, undefined, Never
// primitive datatypes (string, number, boolean)
// if one effected other doesn't get affected
let a = 10;
let b = a;
b = b + 2;
console.log(b);
// if one effected, other automactically gets effected
// refereces ( [], {}, ())
let arr = [1, 2, 3];
let arr1 = arr;
arr1.pop();
console.log(arr, arr1);
let arrray = [1, 2, 3, 4];
let mixedArr = ["hello", 24, { name: "hiii", age: 20 }, { gender: "male" }];
console.log(mixedArr);
// Tuples-> the types which are fixed
// example: if we know that the array size is always fixed and know what datatype will come at each index then we can easily use Tuple
const user = ["Hello", 23];
// Enums syntax
// usefull when there are scenariosn where you need to write hardcoded values
// so instead of hardcoding, just create Enums and user them
var Roles;
(function (Roles) {
    Roles["USER"] = "user";
    Roles["ADMIN"] = "admin";
    Roles["GUEST"] = "guest";
    Roles["SUPER_ADMIN"] = "super_admin";
})(Roles || (Roles = {}));
Roles.ADMIN;
var StatusCodes;
(function (StatusCodes) {
    StatusCodes["SUCCESS"] = "200 Status code, succesfully saved";
    StatusCodes["ERROR"] = "404 Something went wrong";
})(StatusCodes || (StatusCodes = {}));
StatusCodes.SUCCESS;
// we can't do like this in ts
let someVar = 12;
someVar = "Hello";
// if we just declare a var and we don't intialize it, then by default it's type is 'any';
let randomVar;
// in this case, though we have assigned as null, still it's type is any, because null is treated as nothing
let nullVar = null;
function returnNothing() { }
function returnNumber() {
    return 20;
}
function returnString() {
    return "";
}
const returnNumberArrow = (val) => {
    return val;
};
function abcd({ name, age, gender }) {
    console.log(name, age, gender);
}
abcd({ name: "Hello", age: 22, gender: "male" });
function abcd1({ name, age }) {
    console.log(name, age);
}
abcd1({ name: "Hellosss", age: 21 });
function abcdPractice(obj) {
    // all props of RandomUser + Admin accesible
    console.log(obj.name);
}
abcdPractice({ name: "mannnn", admin: "yoooo" });
let c = 10;
const userDetail = { name: "hellllo", age: 44 };
// Classes and Objs
class UserDemo {
    _name;
    _age;
    constructor(_name, _age) {
        this._name = _name;
        this._age = _age;
    }
    get name() {
        return this._name;
    }
    set name(val) {
        this._name = val;
    }
}
let userDemo1 = new UserDemo("Hellloo", 22);
console.log(userDemo1.name);
console.log((userDemo1.name = "harsh"));
class Car {
    _model;
    _price;
    _yearOfManuf;
    constructor(_model, _price, _yearOfManuf) {
        this._model = _model;
        this._price = _price;
        this._yearOfManuf = _yearOfManuf;
    }
    get model() {
        return this._model;
    }
    set model(val) {
        this._model = val;
    }
    get price() {
        return this._price;
    }
    set price(val) {
        this._price = val;
    }
    get yearOfManu() {
        return this._yearOfManuf;
    }
    set yearofManu(val) {
        this._yearOfManuf = val;
    }
}
// static
// we can access the props and methods of class w/o creating the instance of a class
class Static {
    static age = 10;
    static getRandomNumber() {
        return Math.random();
    }
}
console.log(Static.age);
console.log(Static.getRandomNumber());
