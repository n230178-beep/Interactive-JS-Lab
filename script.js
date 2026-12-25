//var canteenName="Campus Canteen";
//let cartItems= 5;
//const gstRate=5;
/*const a=4;
const b=6;
function addition(){
    let c=a+b;
    console.log("sum=",c);
}
addition();*/
function myfunction(){
    var name = "Biryani";
    document.getElementById('ex1').innerHTML=name;
    name = "Idly";
    document.getElementById('ex11').innerHTML=name;
}
function letex(){
    let friedRice = 45;
   document.getElementById('ex2').innerHTML=friedRice;
   friedRice = 50;
   document.getElementById('ex22').innerHTML=friedRice;
}
function consex(){
    const college = "RGUKT canteen";
    document.getElementById('ex3').innerHTML=college;
}
function addition() {
    let a = Number(document.getElementById('num1').value);
    let b = Number(document.getElementById('num2').value);
    let sum = a + b;
    document.getElementById('ex4').innerHTML="Addition of 2 no:"+sum;
}
const canteenName="RGUKT Canteen";
function displayCanteen(){
    console.log(canteenName);
}

