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

let arrray: number[] = [1, 2, 3, 4];

let mixedArr: (
  | string
  | number
  | { name: string; age: number }
  | { gender: string }
)[] = ["hello", 24, { name: "hiii", age: 20 }, { gender: "male" }];
console.log(mixedArr);

// Tuples-> the types which are fixed
// example: if we know that the array size is always fixed and know what datatype will come at each index then we can easily use Tuple
const user: [string, number] = ["Hello", 23];

// Enums syntax
// usefull when there are scenariosn where you need to write hardcoded values
// so instead of hardcoding, just create Enums and user them

enum Roles {
  USER = "user",
  ADMIN = "admin",
  GUEST = "guest",
  SUPER_ADMIN = "super_admin",
}
Roles.ADMIN;
enum StatusCodes {
  SUCCESS = "200 Status code, succesfully saved",
  ERROR = "404 Something went wrong",
}
StatusCodes.SUCCESS;

// we can't do like this in ts
let someVar = 12;
someVar = "Hello";

// if we just declare a var and we don't intialize it, then by default it's type is 'any';
let randomVar;
// in this case, though we have assigned as null, still it's type is any, because null is treated as nothing
let nullVar = null;

function returnNothing(): void {}
function returnNumber(): number {
  return 20;
}
function returnString(): string {
  return "";
}
const returnNumberArrow: unknown = (val: number) => {
  return val;
};

interface User {
  name: string;
  age: number;
  gender: string;
}

function abcd({ name, age, gender }: User) {
  console.log(name, age, gender);
}
abcd({ name: "Hello", age: 22, gender: "male" });

interface User2 {
  name: string;
  age: number;
  gender?: string;
}

function abcd1({ name, age }: User2) {
  console.log(name, age);
}
abcd1({ name: "Hellosss", age: 21 });

interface RandomUser {
  name: string;
  age?: string;
  email?: string;
  pass?: string;
}

interface Admin extends RandomUser {
  admin: string;
}

function abcdPractice(obj: Admin) {
  // all props of RandomUser + Admin accesible
  console.log(obj.name);
}
abcdPractice({ name: "mannnn", admin: "yoooo" });

// type aliases
type sankhya = number;
let c: sankhya = 10;

type users = {
  name: string;
  age: number;
};
const userDetail: users = { name: "hellllo", age: 44 };

// Classes and Objs
class UserDemo {
  constructor(
    public _name: string,
    public _age: number,
  ) {}
  get name() {
    return this._name;
  }
  set name(val: string) {
    this._name = val;
  }
}
let userDemo1 = new UserDemo("Hellloo", 22);
console.log(userDemo1.name);
console.log((userDemo1.name = "harsh"));

class Car {
  constructor(
    public _model: string,
    private _price: number,
    protected _yearOfManuf: number,
  ) {}

  get model() {
    return this._model;
  }
  set model(val: string) {
    this._model = val;
  }

  get price() {
    return this._price;
  }
  set price(val: number) {
    this._price = val;
  }

  get yearOfManu() {
    return this._yearOfManuf;
  }
  set yearofManu(val: number) {
    this._yearOfManuf = val;
  }
}

// static
// we can access the props and methods of class w/o creating the instance of a class
class Static {
  public static age = 10;
  static getRandomNumber() {
    return Math.random();
  }
}
console.log(Static.age);
console.log(Static.getRandomNumber());
