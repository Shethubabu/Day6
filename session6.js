// ===== GLOBAL EXECUTION CONTEXT & WINDOW OBJECT =====

var globalVar = "global var";      // attached to window
let globalLet = "global let";      // not attached to window

function globalFn() {}             // attached to window

// ===== HOISTING =====

console.log(hoistedVar); // undefined
var hoistedVar = 10;

console.log(tdzVar);   // ReferenceError (TDZ)
let tdzVar = 20;

// ===== CALL STACK & EXECUTION CONTEXT =====

function first() {
  console.log("first");
}

function second(callback) {
  callback();             // callback function
  console.log("second");
}

second(first);

// ===== SCOPE =====

var a = 10;

function scopeTest() {
  var b = 20;
  console.log(a);         // global scope
}

scopeTest();
console.log(b);        // ReferenceError

// ===== LET, CONST & BLOCK SCOPE =====

{
  let x = 1;
  const y = 2;
}

// ===== SHADOWING =====

let shadow = 100;

{
  let shadow = 200;       // valid shadowing
  console.log(shadow);
}

console.log(shadow);

// ===== ILLEGAL SHADOWING =====

 let illegal = 10;
{
   var illegal = 20;     // SyntaxError
}

// ===== FIRST CLASS FUNCTIONS =====

const add = function (a, b) {
  return a + b;
};

// ===== CALLBACK FUNCTION =====

function calculate(a, b, operation) {
  return operation(a, b);
}

console.log(calculate(2, 3, add));

// ===== HIGHER ORDER FUNCTION =====

function multiplier(factor) {
  return function (num) {
    return num * factor;
  };
}

const double = multiplier(2);
console.log(double(5));

// ===== CLOSURE =====

function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const inc = counter();
inc();
inc();

// ===== ASYNC CALLBACK & EVENT LOOP =====

console.log("start");

setTimeout(function () {
  console.log("timeout callback");
}, 0);

console.log("end");
