// temperatureconversion
let temp = 100;
let unit = "c" ;
if(unit == "c"){
   let fahrenheit = (temp*9/5)+32;
console.log(`this is temp in fahrenheit:${fahrenheit}`);
}
else if(unit == "f") {
   let celcius = (temp - 32)*5/9;
console.log(`this is in celsius:${celsius}`);
} 
else {
   console.log("this is an invalid unit.");
}
