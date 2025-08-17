let num = 6
let day
switch(num%7){
    case 0 :
    day = "sunday";
    break;
    case 1 :
    day = "monday";
    break
    case 2 :
    day = "Tuesday";
    break;
    case 3 :
    day = "wednesday";
    break;
    case 4 :
    day = "thursday";
    break;
    case 5 :
    day = "friday";
    break;
    case 6:
    day = "saturday";
    break;
    default:
        day = "invalid day number";
}
console.log(`this is day:${day}`)