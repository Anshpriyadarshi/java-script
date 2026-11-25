
# What will indexOf() return if the element appears more than once? Write a short code to demonstrate.
# let arr = [10, 20, 30, 20, 40];
# console.log(arr.indexOf(20));

# Create an array where one element is repeated 3 times. Use lastIndexOf() to find the last occurrence of that element.
# let arr = [10, 20, 30, 20, 40, 20];
# console.log(arr.lastIndexOf(20));

# How is lastIndexOf() different from indexOf()? When would you prefer one over the other?
# let arr = [10, 20, 30, 20, 40, 20];
# console.log(arr.indexOf(20));
# console.log(arr.lastIndexOf(20));

# Create an array of your friends’ names. Check whether a particular name is present using includes() and print a message based on the result.
# let friends = ["Rahul", "Aman", "Rohit", "Priya"];
# let name = "Aman";
# if (friends.includes(name)) {
#    console.log(name + " is present in the array.");
# } else {
#    console.log(name + " is not present in the array.");
# }

# Does includes() work with numbers and strings the same way? Test both and note your observation.

# let numbers = [10, 20, 30, 40];
# let fruits = ["Apple", "Mango", "Banana"];
# console.log(numbers.includes(20));
# console.log(numbers.includes(50));
# console.log(fruits.includes("Mango"));
# console.log(fruits.includes("Orange"));
# console.log(numbers.includes("20"));
# console.log(fruits.includes("mango"));