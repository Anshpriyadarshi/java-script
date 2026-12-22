// // Question 1
// class Laptop {
//     constructor(brand, ram) {
//         this.brand = brand;
//         this.ram = ram;
//     }
//     showSpecs() {
//         console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
//     }
// }
// const l1 = new Laptop("HP", 16);
// l1.showSpecs();

// // Question 2
// class Temperature {
//     constructor(celsius) {
//         this.celsius = celsius;
//     }
//     toFahrenheit() {
//         return (this.celsius * 9/5) + 32;
//     }
// }
// const t = new Temperature(25);
// console.log(t.toFahrenheit());

/* Question 3
Answer => A class declaration in programming defines a blueprint for creating objects, specifying their properties and behaviors. The constructor is a special method that initializes new instances of the class, setting their initial state. Methods defined within the class are shared among all instances, allowing them to perform actions without each instance needing its own copy of the method, thereby promoting memory efficiency and consistency in behavior*/

// // // Question 4
// class movieTicket {
//     constructor(moviename, seatNumber, price) {
//         this.moviename = moviename;
//         this.seatNumber = seatNumber;
//         this.price = price;
//     }
// }
// class printTicket extends movieTicket {
//     printTicket() {
//         console.log("Movie:", this.moviename);
//         console.log("Seat:", this.seatNumber);
//         console.log("Price:", this.price);
//     }
// }
// let m1 = new printTicket("Avengers Doomsday", "A1", 450);
// let m2 = new printTicket("Thor","A2", 350);
// let m3 = new printTicket("Spiderman","s2", 500);
// m1.printTicket();
// m2.printTicket();
// m3.printTicket();

// // Question 5
