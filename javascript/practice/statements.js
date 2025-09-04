//THE IF STETEMENT
var now = new Date();
var dayOfWeek = now.getDay(); //Sunday - saturday : 0 - 6
document.write(dayOfWeek);

if(dayOfWeek == 5) {
    document.write("Have a nice Weekend!<br>");
}

//THE IF...ELSE STATEMENT
var now = new Date();
var dayOfWeek = now.getDay(); // Sunday - saturday : 0 - 6

if(dayOfWeek == 5) {
    document.write("Have a nice Weekend!<br>");
} else if(dayOfWeek == 0) {
    document.write("Have a nice Sunday<br>!");
} else {
    document.write("Have a nice day!<br>");
}

//THE TERNARY OPERATOR
var age = 21;
var userType = age < 18 ? 'child' : 'Adult';
document.write(userType+"<br>"); //Displays Adult

//THE SWITCH CASE
var d = new Date();

switch(d.getDay()) {
    case 0:
        document.write("Today is Sunday.<br>");
        break;
    case 1:
        document.write("Today is Monday.<br>");
        break;
    case 2:
        document.write("Today is Tueday.<br>");
        break; 
    case 3:
        document.write("Today is Wednesday.<br>");
        break; 
    case 4:
        document.write("Today is Thursday.<br>");
        break;
    case 5:
        document.write("Today is Friday.<br>");
        break;
    case 6:
        document.write("Today is Saturday.<br>");
        break;    
    default:
        document.write("No infomation available for that day.<br>");
        break;    
}

var d =new Date();
switch(d.getDay()) {
    case 1:
    case 2:
    case 3: 
    case 4:
    case 5:
        document.write("It is weekday.<br>");
        break;   
    case 0:
    case 6:
        document.write("It is weekend day.<br>");
        break;
    default:
        document.write("Enjoy every day of your life.<br>");
    
}