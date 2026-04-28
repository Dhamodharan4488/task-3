//level 1

//task1 : student form function

function form(name,age,course){
    console.log("name:",name);
    console.log("age:",age);
    console.log("course:",course);
}
form("Naveen",22,"Mern")

//task2 : calculator function
function calc(a,b){
    console.log(a+b);
    console.log(a-b);
    console.log(a*b);
}
calc(30,40)

//task3 : reusable greeting
function call(name){
    console.log("Hello ",name);
}
call("Kamal")
call("Praveen")
call("Sai")

//Level 2

//task4: Return value
function square(num){
    return num*num;
}
console.log(square(5))

//task5 : Scopecheck
function Scopecheck(){
    let secret="javascript"
    console.log(secret);  //secret is declared the let inside the function,so it is a function scope
    
}

//Level 3
//task6 : Merge arrays
let boys = ["car","bike"]
let girls = ["doll","teddy"]

let toys=[...boys,...girls];
console.log(toys);

//task7 : Unlimited numbers

function sumAll(...nums) {
  let total = 0;

  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }

  return total;
}

console.log(sumAll(10, 20, 30, 40)); 

//level 4
//task8 : destruction

let colors = ["red","green","blue"]
let c1=colors[0]
let c2=colors[1]
let c3=colors[2]
console.log(c1, c2, c3)

//task9 : object destructor

let emp = {
 name:"Naveen",
 role:"Developer",
 salary:"5LPA"
}
let d1=emp.name
let d2=emp.role
let d3=emp.salary

console.log(d1, d2)

//Level 5
//task10 : generator

function* offer(){
   yield "10% cashback"
   yield "20% cashback"
   yield "50% cashback"
   yield "Try again"
}
let allval = offer()

console.log(allval.next())
console.log(allval.next());
console.log(allval.next());
console.log(allval.next());

if(allval.next().done){
    console.log("No More Offers")
}

//Level 6
//task11 : curry function

function add(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log(add(10)(20)(30));

//task12 : student marks analyzer

function marks(...nums) {
  let total = 0;

  for (let num of nums) {
    total += num;
  }

  let avg = total / nums.length;

  console.log("Total =", total);
  console.log("Average =", avg);
}

marks(80, 90, 70, 60);

//challenge task

function register(name,role,...skills){
    console.log("name: ",name);
    console.log("role: ",role);
    console.log("skills: ",skills.join(" "));
}
register("Naveen","Frontend","HTML","CSS","JS","React")

