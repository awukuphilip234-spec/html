//Functions
//Defining function
function sayHello(name) {
    alert("Hello, "+name+" welcome to this website!");
}

// calling function
sayHello("phil"); //output: Hello, welcome to this website!

//Function with parrameters

function displaySum(num1, num2) {
    var total = num1 + num2;
    alert(total);
}

//calling function
displaySum(6, 20);  //output: 26
displaySum(-5, 17); //output:12

function showFullname(firstName, lastName) {
    alert(firstName + " " + lastName);
}

//calling function
showFullname("Clark", "Kent"); //Output: Clark Kent
showFullname("John") //output: John undefined

//Default values for Function Parameters

function sayHello(name = 'Guest') {
    alert('Hello,' + name);
}

sayHello(); //output: Hello, Guest
sayHello('John'); // output: Hello, John


function sayHello() {
    alert('hello'+ name);
}
sayHello('phil');


//Returning values from a function
function getSum(num1, num2) {
    var total = num1 + num2;
    return total;
};

alert(getSum(5,6)); //output:11

var sum = getSum(7,25);
alert(sum); // outputs: 32