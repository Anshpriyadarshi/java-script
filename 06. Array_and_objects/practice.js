
//  //What will indexOf() return if the element appears more than once ? Write a short code to demonstrate.
// let arr = [10, 20, 30, 20, 40];
// console.log(arr.indexOf(20));

//  //Create an array where one element is repeated 3 times.Use lastIndexOf() to find the last occurrence of that element.
// let arr = [10, 20, 30, 20, 40, 20];
// console.log(arr.lastIndexOf(20));

//  //How is lastIndexOf() different from indexOf() ? When would you prefer one over the other ?
//     let arr = [10, 20, 30, 20, 40, 20];
// console.log(arr.indexOf(20));
// console.log(arr.lastIndexOf(20));

// // Create an array of your friends’ names.Check whether a particular name is present using includes() and print a message based on the result.
// let friends = ["Rahul", "Aman", "Rohit", "Priya"];
// let name = "Aman";
// if (friends.includes(name)) {
//     console.log(name + " is present in the array.");
// } else {
//     console.log(name + " is not present in the array.");
// }

//  //Does includes() work with numbers and strings the same way ? Test both and note your observation.

// let numbers = [10, 20, 30, 40];
// let fruits = ["Apple", "Mango", "Banana"];
// console.log(numbers.includes(20));
// console.log(numbers.includes(50));
// console.log(fruits.includes("Mango"));
// console.log(fruits.includes("Orange"));
// console.log(numbers.includes("20"));
// console.log(fruits.includes("mango"));

// //SORT()----------------------------------------------
// //1.Sort an array of 5 student names alphabetically and print the result.
// let students = ["Rahul", "Aman", "Priya", "Rohan", "Neha"];
// students.sort();
// console.log(students);

// // 2.Create an array of numbers [40, 100, 5, 25] and sort it. Why is the result incorrect? Explain.
// let numbers = [40, 100, 5, 25];
// numbers.sort();
// console.log(numbers);

// //join ------------------------------------------------------------
// 1.Convert an array of 4 programming languages into a string separated by " | ".
// const arr = ["JavaScript", "Python", "Java", "C++"];
// let str = arr.join(" | ");
// console.log(str);

// 2.What happens if you do not pass any separator to join()? Test and write the output.
// const languages = ["JavaScript", "Python", "Java", "C++"];
// let str = languages.join();
// console.log(str);

// // #example ~ 1
// const student = {
//     name : "Ansh",
//     age : 22,
//     course : "CSE",
//     "last name" : "priyadarshi",
//     email : "ansh@gmail.com",
// }
// console.log(student.name);
// console.log(student.age);
// console.log(student["course"]);
// console.log(student["last name"]);
// let key = "email";
// console.log(student[key]);

// // Question 2 
// let person = {
//     firstName: "John",
//     lastName: "Doe"
// };
// person["full name"] = "John Doe";
// console.log(person);

// // Question 3
// let student = {
//     name: "Alice Johnson",
//     age: 21,
//     course: "Mathematics"
// };
// student.course = "Physics";
// console.log("Updated course:", student.course);

// const cart = [
//     {name:"samsung tv", price: 35000},
//     {name:"iphone 14", price: 120000},
//     {name: "lg fridge", price: 45000},
// ]

// // console.log(cart[1].name, cart[1].price)

// for(let i=0; i<=cart.length-1; i++){
//     let product = cart[i];
//     console.log(product.name,"=>", product.price)
// }
// const book = {
//     name: "The Great Gatsby",
//     author: "F. Scott Fitzgerald",
// }

// const books = [
//     {name: "Harry Potter", author: "J.K. Rowling"},
//     {name: "To Kill a Mockingbird", author: "Harper Lee"},
//     {name: "The alchemist", author: "Paulo Coelho"}, 
// ]


// for(let i=0; i<=books.length-1; i++){
//     let bookData = books[i];
//     console.log(bookData.name, "=>", bookData.author)
// }

// Example------------------////////////////////////////------------------------

// 1. primitives 
// let a=10;
// let b=20;
// b=15;
// console.log(a);

// 2. Non-primitives are stored by PaymentAddress(reference)
// let a = {
//     age : 20
// }
// let b=a;
// b.age=30;
// console.log(a);


// let a = [1,2,3];
// let b = a;
// b[1]=99
// console.log(a)

// var x = 50;
// var y = x;
// y = 100;
// console.log(x);
// console.log(y);

// var student1 ={
//     name: "Arun",
//     age: 19
// }
// var student2 = student1;
// student2["mobile number"]= 7765825806;
// student2.name = "Ansh"
// console.log(student1)

// const countries1 = ["india","UAE"];
// const countries2 = countries1
// countries2["UAE"]="Pakistan";
// console.log(countries1)

// // Example of reference Data type (non-primitive)
// const a = {
//     name : "Rajesh"
// }
// let b = a;
// b.name = "Rakesh";
// console.log(a)

// const arr1 = ["ansh","Akash","anny"];
// let arr2 = arr1;
// arr2[1]="Akash"
// arr2.push("Ananya")
// console.log(arr1)

// // mutable examole = array & Objects
// let arr =[10,20,30];
// arr[0]=99;
// console.log(arr);

// let student = {
//     name : "santosh"
// }
// student.name ="shailesh"
// console.log(student)

// Example --------------------------------------------------------------
// Object-method => 0;

// const s1 ={name:"Adarsh" , marks:35}
// const s2 = {age:21}
// const s3 = Object.assign(s1,s2);
// console.log(s3)

// ------------------------------------------------------------------------

// let userJSONStr=`{
// "name":"akhilesh sharma",
// "age":19,
// "marks":[10,20,30],
// "address":{
// "city":"kalol"}
// }`
// console.log(userJSONStr)

// -----------------------------------------------------------------------------

// let JSONstr = `{"name":"suresh","age":22,"isstudent":true}`
// let profile = JSON.parse(JSONstr)
// console.log(profile)

// -----------------------------------------------------------------------------

// practice Question ==================================/////////////////======================================

// const orders = [
//     {
//         orderId: 1,
//         products: [
//             { name: "Laptop", price: 50000, quantity: 1 },
//             { name: "Mouse", price: 500, quantity: 2 },
//         ],
//     },
//     {
//         orderId: 2,
//         products: [
//             { name: "Mobile", price: 20000, quantity: 2 },  
//             { name: "Headphone", price: 2000, quantity: 1 },
//         ],
//     },
// ];

// let total = 0;

// orders.forEach(function (order) {
//     order.products.forEach(function (product) {
//         total += product.price * product.quantity;
//     });
// });

// console.log("Total Price:", total);

// ==================================================================

// var students = [
//     {name :"meera" , marks:88},
//     {name :"kabir" , marks:76},
//     {name :"ananya" , marks:92},
// ];
// let filteredStudents=[]
// for(let i=0; i<students.length-1;i++){
//     if(students[i].marks>=85){
//         filteredStudents.push(students[i])
//     }
// }
// console.log(filteredStudents)

// =================================================================

// const employee = [
//     {name : "Rahul",salary:50000},
//     {name : "Amit", marks:35000},
//     {name : "priya",salary:75000},
//     {name : "Neha", salary:45000},
//     {name : "raj", salary:60000},
//     {name : "simran", salary:90000},
//     {name : "karan", salary:40000},
// ];
// let filteredEmployee=[]
// for(let i=0;i<employee.length-1;i++){
//     if(employee[i].salary>=60000){
//         filteredEmployee.push(employee[i])
//     }
// }
// console.log(filteredEmployee)

// ==================================================================

// let arr = [1,4,9,16,25];
// arr.forEach((ele,idx,arr)=>{
//     console.log("a square root => " + ele**(1/2))
// })
// =====================================================================

// let prices = [100,200,300,250]
// prices.forEach((ele, index, arr) => {
//     arr[index] = ele - ele * 0.10
// })
// console.log(prices)

// =======================================================================

// 4. reduce()=> to perform an operation on each element of an arrey & return a single CSSMathValue;

// Array.reduce((acc,curr,index,arrey)=>{
//     // code
// })

// ====================================================================

// let arr =[10,20,30];
// let sum = arr.reduce((acc, curr)=>{
//     return acc+curr;         //0+10=>10, 10+20=>30, 30+30=>60
// },0);
// console.log(sum)

// =====================================================================

// let nums = [77,66,99,88];
// let max=nums.reduce((acc,curr)=>{
//     return curr>acc ? surr : acc; //A:77,77 => 77 | B:77,66 => 77 | c:77,99 => 99
// },nums[0]);
// console.log(max)

// =========================================================================

// let studentName = "krishnakant";
// let studentArr=studentName.split('');
// // console.log(studentArr)
// let freqObj=studentArr.reduce((acc, curr, index, arr)=>{
// if(acc[curr]==undefined){
//     acc[curr]=1
// }else{
//     acc[curr]++;
// }
// return acc;
// }, {})
// console.log(freqObj)

