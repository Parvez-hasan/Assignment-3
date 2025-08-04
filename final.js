/** Problem -01 ( Divide the Asset ) **/
var area = 100;

//my code here
var result = area / 2;
    console.log(result);


/** Problem -02 ( Cycle or Laptop ) **/
var money = 10000;
//my code here

if(money >= 45000){

    console.log("Laptop");
} 
else if (money >= 10000){
    console.log("Cycle");
} 
 else{
    console.log("Chocolate"); 
 }
 
 
/** Problem -03 ( Medicine Planner ) **/
var lastDay = 11 ;
//my code here

if(lastDay>= 3 && lastDay <= 30){

    for(i = 1; i<= lastDay; i++){
        if(i%3===0){
            console.log(i+" - medicine");  
        }
        else{
            console.log(i+" - rest");   
        }
    };
}


/** Problem 04 - (Delete / Store) **/

var fileName= "pdfData.jpg";
//my code here
var extension = fileName.slice(fileName.lastIndexOf);

if (fileName.includes("#") || fileName.includes(".pdf") || fileName.includes("docx")){
              
    console.log("Store");
    
} else{
    console.log("Delete");

}

/** Problem 05 - ( PH Email Generator ) **/

var student= { 
    name: "jhankar" ,
    roll: 1014 ,
    department: "cse" }

//my code here

  var info = student.name + student.roll + '.' + student.department + "@ph.ac.bd";
 console.log(info);
 
 
 /** Problem 06 :  (Current Salary )  **/
var experience = 30;
var startingSalary = 45000;

// my code here 
if(startingSalary > 0 && startingSalary <= 1000000 && experience <= 50){

var presentSalary = startingSalary

for(i = 1; i <= experience; i++){
    presentSalary = presentSalary + (presentSalary * 5)/100

}
};
console.log(presentSalary.toFixed(2));
