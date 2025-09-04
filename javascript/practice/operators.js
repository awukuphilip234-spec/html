//ARITHMETIC OPERATOR
    var x = 10;
    var y = 4;
    alert(x+y); //output: 14
    alert(x-y); //output: 6
    alert(x*y); //output: 40
    alert(x/y); //output: 2.5
    alert(x%y); //output: 2

    //ASSIGNMENT OPERATORS
    var x; //Declaring Variable\
    x=10;

    document.write(x+"<br>"); //Output: 10
    x = 20;
    x += 30;
    document.write(x+"<br>"); //Output: 50

    x = 50;
    x -= 20;
    document.write(x+"<br>"); //Output: 30

    x = 5;
    x *= 25;
    document.write(x+"<br>"); //Output: 30

    x = 50;
    x /=30;
    document.write(x+"<br>"); //Output: 5

    x = 100;
    x %=15;
    document.write(x+"<br>"); //Output: 10

    //STRING OPERATORS
    var str1 = "Hello";
    var str2 = "World";

    document.write(str1 +str2+"<br>"); //Output: Hello World!

    str1 += str2;
    document.write(str1+"<br>"); //Output: Hello World!

    //INCREAMENT AND DECREAMENT
    var x; // Declearing variable

    x = 10;
    document.write(++x+"<br>"); //Output:11
    document.write(x+"<br>");   //Output:11

    x=10;
    document.write(x++);   //Output:10
    document.write("<br>"+x);   //Output:11

    x=10;
    document.write(--x+"<br>");   //Output:9
    document.write(x+"<br>");   //Output:9

    x=10;
    document.write(x--);   //Output:10
    document.write("<br>"+x);   //Output:9

    //LOGICAL OPERATORS
    var year = 2018;

    //leap years are divisible by 400 or by 4 but not 100
    if((year % 400 ==0) || ((year % 100 != 0) && (year % 4 == 0))){
        document.write("<br>"+year + "is a leap year");
    }else{
        document.write("<br>"+year + "is not a leap year");
    }

    //COMPARISM OPERATORS
    var x = 25;
    var y = 5;
    var z = "25";

    document.write(x == z+"<br>"); // Output: true
    document.write(x === z+"<br>"); // Output: false
    document.write(x != y+"<br>"); // Output: true
    document.write(x !== z+"<br>"); // Output: true
    document.write(x < y+"<br>"); // Output: true
    document.write(x > y+"<br>"); // Output: false
    document.write(x <= y+"<br>"); // Output: true
    document.write(x >= y+"<br>"); // Output: false

    