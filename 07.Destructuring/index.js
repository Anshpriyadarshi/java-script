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


