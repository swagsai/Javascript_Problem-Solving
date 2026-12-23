// indexOf() = indexOf is a javascript methods that finds the position(index) of character or value in a string or array

//find the missing number

let arr = [1, 2, 3, 5, 6, 7];

let missingNumber = 0 

for(let i=1;i<=7;i++){
  let found = false
    
    for(let j=0;j<arr.length;j++){
      if(arr[j]===i){
        found=true;
        break
      }
        
    }

    if(found===false){
        missingNumber=i
    }
    
}
console.log(missingNumber);

