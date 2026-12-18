// // Example 1
// let subjects = ["HTML","CSS","JS","Python"];
// let [sub1,sub2,sub3,sub4] = subjects;
// console.log(sub3,sub1)

// // Example 2
// const marks = [95, 88,77];
// let [maths, chemistry,physics] = marks
// console.log(physics,chemistry,maths)

// // skip ===================================================

// // Example 3
// const marks = [95,88,77];
// let[ ,maths,physics]= marks 
// console.log(physics,maths)

// // Default values ========================================= 

// // Example 4 
// let data = [undefined,"123"];
// let [role="Guest",password]=data;
// console.log(role,password)

// // Example 5
// let marks = [90,undefined,77];
// let [m1=0,m2=0,m3=0]=marks;
// console.log(m1,m2,m3)

// //swap variables ===========================================

// // Example 6
// let maths=90;
// let chemistry=88;
// [chem,maths]=[maths,chemistry];
// console.log(maths,chemistry)

// //Rest operator ============================================

// // Example 7 
// const student = ["ved","het","dev","aman","aditya"];
// let [s1,s2,...lab3]=student;
// console.log(lab3,s2,s1);

// //object destructuring ========================================

// // Example 8
// const student = {
//     name:"Ravi",
//     age:19,
//     branch:"CSE"
// }
// let {name,branch,age,address}=student;
// console.log(name,age,branch ,address);

// //Rename the variables

// // Example 9
// const car = {
//     name:"Audi",
//     year:2019,
// }
// let {name:carName, year:yearOfRelease}=car;
// console.log(carName,yearOfRelease)

// // Example 10
// const user = {
//     name:"Ansh1234",
//     age:18,
//     isAdmin:undefined
// }
// let {name, age=18,role="Guest",isAdmin=false}=user;
// console.log(isAdmin,age,name)

// //Destructuring in function parameters

// // Example 11
// function getInfo(age,user){
//     console.log("The user",name, "is having an age",age)
// }
// const user ={
//     name:"ayush",
//     age:22
// }
// getInfo(user);


// // template literals(Backticks``)=> provide a way to write the string.===============================

// // 1. insert variable(interpolation)=>
// let name ="ansh"
// let city ="patna"
// console.log(`the student ${name} is from ${city}.`)

// // 2.insert the expression ===========================================================================
// let m1 = 90;
// let m2 = 95;
// let total = m1+m2;
// console.log(`the student gets the total marks as ${total}`)

// // example 2
// let m1 = 90;
// let m2 = 95;
// console.log(`the student gets the total marks as ${m1+m2} & avg marks ${m1+m2/2}`)

// // 3.multiline literals ==================================================================================

// with \n
// console.log("hi guys,\ngood afternoon!")

// // without \n 
// console.log(`hii guys
//     i am ansh `)

// // 4.HTML templete ===========================================================================================

// let heading = `<h2>hello <em style="color:red">folks</em></h2>`
// document.body.innerHTML=heading;


// let data=[
//     {name:"Nike shoes", price:10000},
//     {name:"adidas", price:2000}
// ]
// let productCard = `<div style="border:3px solid; width:30vw">
//         <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="">
//         <h3>product Name:${product.name}</h3>
//         <p>price:${product.price}</p>
//         <button>Add to cart</button>
//     </div>`
// document.body.innerHTML = productCard;

// // 5.ternary operator =====================================================================================
// let marks = 35;
// console.log(`the student is ${marks>=35 ? "passed" : "failed"}`)

// // 6.object and arrays
// let student = {
//     name :"ansh",
//     marks : 89,
//     address : {
//         city:"kalol"
//     }
// }
// console.log(`the student ${student.name} is from ${student.address["city"]} & getting the marks ${student.marks}`)

// //spread & rest operators ====================================================================================

// //spread = copy the arr & object ; in function calling
// //rest = destructuring of arr & object ; in function params;

// //spread operator with arr 
// //a. copy the arr =>

// let subject = ["HTML","CSS","JS"];
// let techStacks = [...subject]
// console.log(subject,techStacks);

// // b. merge the arr =>
// let arr1 = [2,3,5];
// let arr2 = [13,11,17,19];
// let mergedArr=[...arr1,...arr2];
// console.log(mergedArr)

// // c. Add Elements =>

//     let fruits = ['apple','banana','kiwi'];
//     fruits = ["Coconut",...fruits,"orange"]
//     console.log(fruits)

// // string => Array 

// let studentName="krishnakant";
// // console.log(studentName.split(''))
// let studentNameArr=[...studentName];
// console.log(studentNameArr)


// // 2nd part => SPREAD WITH OBJECT 

// // a) copy the object 
// let user ={
//     name:"shantosh",
//     age:20,
//     isRegistered:true
// }
// let profile = {...user}
// console.log(profile,user)

// // b) merge object 
// let user ={name:"Sam"}
// let info ={age:21,city:"kalol",college:"SU"}
// let userInfo={...user,...info};
// console.log(userInfo)

// // c) add or overwrite properties 
// let studentInfo={
//     name:"suraj",
//     age:20,
//     city:"kalol",
//     age:22
// }
// studentInfo["name"] = "sunil";
// console.log(studentInfo)

// // d) in function call =>

// const getResult=(m1,m2,m3)=>{
//     console.log(`the students get a marks as ${marks.join(", ")}`)
// }
// let marks =[90,98,95];
// getResult(...marks)

// //3rd = Rest operator

// //a) in arr destructuring

// let students = ["Daksh","Dev","tarang","Harsh","om"];
// let [s1,s2,s3,...others]=students;
// console.log(others,s1,s2,s3)

// // A] property shorthand
// let name ="Ansh";
// let age=19;
// let city= "Ahmedabad";

// const student = {name,age,city}
// console.log(student)

// let username = "Ansh"
// let age =19;
// let address="kalol,Gandhinagar"
// const user={
//     name:username,
//     age,
//     city:address.split(",")[0]
// }
// console.log(user)

