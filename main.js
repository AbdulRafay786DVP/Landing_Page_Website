let weight = parseFloat(prompt("Enter your weight (kg):"));
let height = parseFloat(prompt("Enter your height (meters):"));
let bmi = weight / (height * height);
alert("Your BMI is: " + bmi.toFixed(2));
if (bmi < 18.5) {
    alert("You are Underweight.");
} else if (bmi < 25) {
    alert("You have a Normal weight.");
} else if (bmi < 30) {
    alert("You are Overweight.");
} else {
    alert("You are Obese.");
}