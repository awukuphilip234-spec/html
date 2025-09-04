// 1. While loop - prints numbers from 1 to 5
var i = 1;
while(i <= 5) {
    document.write("<p>The number is " + i + "</p>");
    i++;
}

// 2. For loop - also prints numbers from 1 to 5
for(var i = 1; i <= 5; i++) {
    document.write("<p>The number is " + i + "</p>");
}

// 3. Loop through an array of fruits
var fruits = ["Apple", "Banana", "Mango", "Orange", "Papaya"];
for(var i = 0; i < fruits.length; i++) {
    document.write("<p>" + fruits[i] + "</p>");
}

// 4. Loop through an object’s properties
var person = {
    "name": "Clark",
    "surname": "Kent",
    "age": "36"
};
for(var prop in person) {
    document.write("<p>" + prop + " = " + person[prop] + "</p>");
}

// 5. Do...while loop - prints numbers from 1 to 5
i = 1; // Reset i before using in do...while
do {
    document.write("<p>The number is " + i + "</p>");
    i++;
} while(i <= 5);
