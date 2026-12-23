// let employees = [
//   { name: "Sairam", department: "Frontend" },
//   { name: "Arun", department: "Backend" },
//   { name: "Kumar", department: "HR" },
//   { name: "Ravi", department: "Testing" },
//   { name: "Vijay", department: "Design" }
// ];

// let result = []
// for(let i=0;i<employees.length;i++){
//    result[i]={
//     name:employees[i].name
//    }
// }
// console.log();

// console.log("Number of employes:",count);

// let arr = [1, 0, 1, 0, 1, 0];

// let result = [];
// let index = 0;

// for(let i=0;i<arr.length;i++){
//   if(arr[i]!==0){
//     result[index] = arr[i]
//     index++
//   }
// }
// for( let i=index;i<arr.length;i++){
//  result[i]=0
// }
// console.log(result);
//1. Find the employee with the highest salary.
// let employees = [
//   { id: 1, name: "Arun", department: "IT", salary: 25000 },
//   { id: 2, name: "Bala", department: "HR", salary: 30000 },
//   { id: 3, name: "Kumar", department: "IT", salary: 40000 },
//   { id: 4, name: "Ravi", department: "Sales", salary: 20000 },
//   { id: 5, name: "Suresh", department: "HR", salary: 35000 },
//   { id: 6, name: "Vijay", department: "IT", salary: 45000 },
//   { id: 7, name: "Ajay", department: "Sales", salary: 28000 }
// ];

// ///counnt employes in each department 
// let ITCount = 0;
// let HRCount = 0;
// let salesCount = 0;

// for(let i=0;i<employees.length;i++){
//   let value =  employees[i].department
//   if(value==="IT"){
//     ITCount ++
//   }
//   else if(value==="Sales"){
//     salesCount ++
//   }
//   else if(value==="HR"){
//     HRCount ++
//   }
// }
// console.log("IT department  :",ITCount);
// console.log("HR department  :",HRCount);
// console.log("Sales department  :",salesCount);

// console.log("overAll count :",ITCount+HRCount+salesCount);


//1.Print all the employees name

//2.filter the IT employeees name

//3// Find the lowest salary employee.

// const lowestSalary = employees.filter((val)=>{
//   let lowest  = employees[0]
//   return val.salary<lowest.salary
// })
// console.log(lowestSalary);

//without using any methods

// let lowest = employees[0];

// for(let i=0;i<employees.length;i++){
//   if(employees[i].salary<lowest.salary){
//     lowest = employees[i]
//   }
// }
//  console.log(lowest);
 
// for(let i=0;i<employees.length;i++){
// if(employees[i].salary>30000){
//      console.log(employees[i].name)
// }

// }

// const greater  = employees.filter((val)=>{
//   return val.salary>30000
// })
// .map((num)=>num.name)
//  console.log(greater);
 








// let highestSalary = employees[0]
// for(let i=0;i<employees.length;i++){
   
//   if(employees[i].salary>highestSalary.salary){
//    highestSalary = employees[i]
    
//   }
    
  
  
// }
// console.log(highestSalary);


let arr = [2, 5, 2, 8, 5, 2, 9, 8, 10];

let output = [...new Set(arr)];
console.log(output);

