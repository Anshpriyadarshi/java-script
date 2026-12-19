import {x,y} from "./variable.js"
import sum,{sayHello,welcome} from "./function.js"
import student from "./class.js"

console.log(x,y)
console.log(sum(x,y))
console.log(welcome(),sayHello())
let s1 =new student("vishal",20,"kalol")
console.log(s1);

