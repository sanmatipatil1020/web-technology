//activity 1-declare array ,function ,object
//activity -2 reverse a number
//activity -3 check palindrome number
//activity -4 fibonacci number
//activity -5 find largest number in array
//6 - find duplicate number in array
//7-find missing number in array
//8-check vowels in string
//9-check palindrome in string
//10-check even /odd
//11-function to find sum of array


//activity-1
//array declaration
let ar=[1,2,3,4,5];
console.log(ar);


//function declaration
 function sum(a,b){
  return a+b;
 }

 console.log("sum of a and b is:"+sum(2,3));

 //object declaration
 let student_info={
    "name":"sanmati patil",
    "age":21,
    "department":"cse-aiml"
 }
 console.log(student_info);

 //check even/odd
 
 function even_or_odd(number){
    if(number%2==0){
        console.log("even");
        
    }
    else{
        console.log("odd");
        
    }

 }
 even_or_odd(100);

 //function for sum of array
 let arr=[10,20,30];
 function sum_of_array(arr){
   let sum1=0;
    for( let i=0;i<arr.length;i++){
      sum1=sum1+arr[i];
    }
    return sum1;
}
 console.log("sum of array:"+ sum_of_array(arr));
 
 //check palindrome
 function palindrome(n){
   let original=n;
   let rev=0;
   while(n>0){
      let rem=n%10;
      rev=rev*10+rem;
    n= Math.floor(n / 10);
   }
   if(original==rev){
      console.log("palindrome");
      
   }
   else{
      console.log("not palindrome");
      
   }
 }
  palindrome(121);

  //reverse number
  function reverse(n){
   let rev=0;
   while(n>0){
      let lastdigit=n%10
      rev=rev*10+lastdigit;
      n=Math.floor(n/10);
   }
   return rev;
  }
  console.log(reverse(1234));
  //find largest number in array
  let arr1=[10,45,21];
  let largest=0;
  function largest_number(arr1){
   for(let i=0;i<arr1.length;i++){
         if(arr1[i]>largest){
            largest=arr1[i];
         }

   }
   return largest;
 }
 console.log(largest_number(arr1));

 //fibonacci series
 function fibonacci(n) {
    let a = 0, b = 1;

    for (let i = 1; i <= n; i++) {
        console.log(a);   
        let c = a + b;
        a = b;
        b = c;
    }
}

fibonacci(10);
//find duplicate number in array
let arr2 = [1, 2, 3, 2, 4, 5, 3];

function findDuplicate(arr) {
    for (let i = 0; i < arr2.length; i++) {
        for (let j = i + 1; j < arr2.length; j++) {
            if (arr2[i] === arr2[j]) {
                console.log("Duplicate:", arr2[i]);
            }
        }
    }
}

findDuplicate(arr2);

//check vowels in string

function checkVowels(str) {
    let vowels = "aeiouAEIOU";
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    console.log("Vowels count:", count);
}

checkVowels("Hello World");
//check palindrome in string

function isPalindrome(str) {
    let rev = "";

    for (let i = str.length - 1; i >= 0; i--) {
        rev = rev + str[i];
    }

    if (str == rev) {
        console.log("Palindrome");
    } else {
        console.log("Not Palindrome");
    }
}

isPalindrome("madam");
//find missing number in array
let arr3 = [1, 2, 4, 5];
let n = 5;

function findMissing(arr3, n) {
    let total = (n * (n + 1)) / 2;
    let sum = 0;

    for (let i = 0; i < arr3.length; i++) {
        sum += arr3[i];
    }

    console.log("Missing number:", total - sum);
}

findMissing(arr3, n);



 
  

 
 



