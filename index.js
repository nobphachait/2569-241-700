//string number boolen
let name = "John Doe"; //string
let age = 30; //number
let surname = "Jane Smith";//เปลี่ยนค่าได้และจะเป็นค่าล่าสุดที่เปลี่ยน
const PI = 3.14; //constant การประกาศตัวแปรที่ไม่สามารถเปลี่ยนค่าได้ เปลี่ยนแล้ว error
console.log("Name:", name);
console.log("Age:", age);
console.log("PI:", PI);
/*
+ คือการบวก
- คือการลบ
* คือการคูณ
/ คือการหาร
% คือการหารเอาเศษ
*/
let a = "1";
let b = "1";
let aa = "Tom" // string เหมือนกับ bb
let bb = 'aa' // string เหมือนกับ aa
let c = a+b;

console.log("name+Surname:", name + " " + surname);
console.log(c);
/**
== คือ เท่าท่ กับ
!= ไม่เท่าท่ กับ
<
>
<=
>=
*/
let num1 = 10;
let num2 = 20;
let total = num1 + num2;
console.log(total);
// if comdition
if(num1 = num2){
console.log("num1 is less than num2");
}
// if else condition
if(num1 <= num2){
console.log("num1 is less than num2");

}else{
console.log("num1 is greater than num2");
}
// if else if else
if(num1 < num2){
console.log("num1 is less than num2");
}else if(num1 > num2){
console.log("num1 is greater than num2");
}else{
console.log("num1 is equal to num2");
}
// grade
let score = 85;
if(score >= 90){
console.log("Grade A");
}else if(score >= 80){
console.log("Grade B");
}else if(score >= 70){
console.log("Grade C");
}else if(score >= 60){
console.log("Grade D");
}else{
console.log("Grade F");
}