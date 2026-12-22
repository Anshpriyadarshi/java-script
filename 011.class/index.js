// class => Blueprints to create the objects;

// //syntax------------------------------------
// class className{
//     constructor(){
//     }
//     method(){

//     }
// }

// class Students {
//     constructor(name, age, city) {
//         this.name = name;
//         this.age = age;
//         this.city = city;
//     }
//     introduce() {
//         console.log(`Hi, I am ${this.name}`);
//     }
// }
// let s1 = new Students("Vinod", 20, "Delhi");
// console.log(s1);
// console.log(s1.name);     
// s1.introduce();      


// class Book {
//     constructor(title, author, price) {
//         this.title = title;
//         this.author = author;
//         this.price = price;
//     }
//     applyDiscount() {
//         this.price -= this.price * 0.10; // Reduce price by 10%
//     }
// }
// let book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", 20);
// let book2 = new Book("1984", "George Orwell", 15);
// console.log(`Original Price of "${book1.title}": $${book1.price}`);
// console.log(`Original Price of "${book2.title}": $${book2.price}`);
// book1.applyDiscount();
// book2.applyDiscount();
// console.log(`Discounted Price of "${book1.title}": $${book1.price}`);
// console.log(`Discounted Price of "${book2.title}": $${book2.price}`);

// class student{
//     constructor(name,age,city){
//         this.name = name;
//         this.age = age;
//         this.city = city;
//     }
//     introduce(){
//         console.log(`Hi I am ${this.name}`)
//     }
// }
// let s1 = new student("sudesh",19,"Kalol")
// console.log(s1.name, s1.city, s1.age)
// s1.introduce();

// class product{
//     constructor(name,price){
//         this.name = name;
//         this.price = price;
//     }
//     displayDetails(){
//         console.log("product Name =",this.name, "product price =",this.price)
//     }
// }
// let s1 = new product("iPhone",158000)
// console.log(s1.name,s1.price)
// s1.displayDetails();


// // Inheritance => to acquire properties & methods from one class to other class ===========================================================

// class person{
//     constructor(name , age){
//         this.name = name;
//         this.age = age;
//     }
//     greet(){
//         console.log(`Hi I am ${this.name}`)
//     }
// }                                                //parent to child inheritence => person to student by extend

// class student extends person{
// }
// let s1 = new student("Ansh",20)
// console.log(s1.name,s1.age)
// s1.greet()


// // Question 1 
// class Bankaccount{
//     constructor(accountHolder,balance){
//         this.accountHolder = accountHolder;
//         this.balance = balance;
//     }
//     deposit(amount){
//         this.balance+=amount;
//         // console.log(`Add money ${this.amount}`)
//     }
//     withdraw(amount){
//         if (this.balance>0 && amount <=this.balance){
//             this.balance-=amount;
//         }else{
//             console.log("Insufficient Balance")
//         }
//     }
//     checkBalance(){
//         return this.balance;
//     }
// }
// let bankAcc1 = new Bankaccount("vinod", 50000);
// console.log(bankAcc1.accountHolder,bankAcc1.balance);
// bankAcc1.deposit(5000);                    //Method 1
// // console.log(bankAcc1.balance)           
// console.log(bankAcc1.checkBalance());      //Method 2
// bankAcc1.withdraw(10000);
// console.log(bankAcc1.checkBalance());      

// // Question 2 
// class vehicle{
//     constructor(brand,model){
//         this.brand = brand;
//         this.model = model;
//     }
//     start(){
//         console.log("vehicle Started!")
//     }
// }
// class car extends vehicle{
//     drive(){
//         console.log("Driver is driving a car")
//     }
// }
// let car1 = new car("Rubicon","Mahindra");
// console.log(car1.brand,car1.model)        // from parent
// car1.start()                              // from parent
// car1.drive()                              // from child's own method

// // super keyword => call the parent constructor =================================================

// class person{
//     constructor(name , age){
//         this.name = name;
//         this.age = age;
//     }
//     greet(){
//         console.log(`Hi I am ${this.name}`)
//     }
// }                                                //parent to child inheritence => person to student by extend
// class student extends person{
//     constructor(name,age,marks){
//         super(name,age);
//         this.marks = marks;
//     }
// }
// let s1 = new student("Ansh",20,90)
// console.log(s1.marks)

// //method overriding ===============================================================================

// // Question 1
// class Animal {
//     makeSound() {
//         console.log("animal makes sound");
//     }
// }
// class Dog extends Animal {
//     makeSound() {
//         console.log("Dog Barks!");
//     }
// }
// class Cat extends Animal {
//     makeSound() {
//         console.log("Cat Sounds Meow!");
//     }
// }
// let cat = new Cat(); // Corrected to use uppercase 'C'
// cat.makeSound(); // Calls Cat's makeSound method
// new Dog().makeSound(); // Calls Dog's makeSound method

// // Question 2
// class Payment {
//     processPayment() {
//         console.log("Process of payment");
//     }
// }
// class UPI extends Payment {
//     constructor() {
//         super(); // Call the parent class constructor
//         this.processPayment(); // Call the processPayment method
//         console.log("Payment method by UPI");
//     }
// }
// class CreditCard extends Payment {
//     processPayment() {
//         super.processPayment(); // Call the parent class method
//         console.log("Payment Method Credit Card");
//     }
// }
// let m1 = new Payment();
// let m2 = new UPI();
// m1.processPayment();
// m2.processPayment();
// new CreditCard().processPayment();

// // Single inheritance============================================================================

// class Notifications {
//     send() {
//         console.log("Notifications processing ... ")
//     }
// }
// class EmailNotifications extends Notifications {
//     send() {
//         super.send()
//         console.log("Email notification send ...! ")
//     }
// }
// new EmailNotifications().send()

// // MultiLevel Inheritance =======================================================================

// // Ex 1

// class Person {
//     info() {
//         console.log("Hi, I am Person");
//     }
// }
// class Employee extends Person {
//     details() {
//         console.log("Hi, I am Employee");
//     }
// }

// class MAnager extends Employee {
//     introduce() {
//         console.log("Hi, I am Personi");
//     }
// }
// new MAnager().info()   

// // Ex 2

// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }
// class Employee extends Person {
//     constructor(name, age, employeeId, salary) {
//         super(name, age)
//         this.employeeId = employeeId;
//         this.salary = salary;
//     }
// }
// class Manager extends Employee {
//     constructor(name, age, employeeId, salary, teamSize) {
//         super(name, age, employeeId, salary)
//         this.teamSize = teamSize;
//     }
// }
// console.log(new Employee("Vikarant", 45, 101, 120000).name)
// console.log(new Manager("Vikam", 45, 101, 120000).name)

// // Ex 3
// class Shape {
//     calculateArea() {
//         console.log("Calculating the area")
//     }
// }
// class Circle extends Shape {
//     calculateArea(r) {
//         return Math.PI * (r ** 2)
//     }
// }
// class Rectangle extends Shape {
//     calculateArea(l, b) {
//         return l * b
//     }
// }
// console.log(new Circle().calculateArea(5), "cm^2")
// console.log(new Rectangle().calculateArea(7,8),"m^2")


