function sum(a,b){
    let r=a+b;
    return r;
}
let s=sum(10,20);
console.log(s);

function myfunction(username){
    return `${username}just login`;
}
let s1=myfunction();//when string is empty it gives undefined as output
console.log(s1);
//... -it is a spread operator it bundles all numbers into one array
function num(...n1){
    return n1;
    
}
let s3=num(200,300,400);
console.log(s3);

let obj={
    "name":"sanmati",
    "age":21,

}
function handleObj(anyObj){
    console.log(`my name is ${anyObj.name} and age is ${anyObj.age}`);
    
}
handleObj(obj);

const ar=[1,2,3,4,5];
function myarray(a){
 return `first element in array is ${a[0]}`;
 
}
console.log(myarray(ar));

//what is arrow function ,usecase ,diiff between simple function and arrow function
//Arrow functions
const addition=(a,b)=>{
    return a+b;
}
console.log(addition(5,10));


// const f1=function chai() {
//      username="sanmati"
//     console.log(this.username);
    
// }
// chai();


// const arrowfun=()=>{
//     let  username="sanmati"
//     console.log(this);
    
// }
// console.log(arrowfun);


//1.what is arrow function
//=>
//2.difference between arrow function and simple function,what is this keyword ,why we do not use this keyword
//3.write a code for arrow function with 2 example
//ex-1
  const f1=(a,b)=>{
    return a%b;
  }
  console.log(f1(10,5));
  //ex-2
  const f2=(s)=>{
    return s*s;
  }
  console.log(f2(10));
//4.write a code for switch case in javascript
   let ch='U';
   switch(ch){
    case 'a':console.log("vowel a");
             break;
    case 'e':console.log("vowel e");
             break;
    case 'i':console.log("vowel i");
             break;
    case 'o':console.log("vowel o");
             break;
    case 'u':console.log("vowel u");
             break;
    case 'A':console.log("vowel A");
             break;
    case 'E':console.log("vowel E");
             break;
    case 'I':console.log("vowel I");
             break;
    case 'O':console.log("vowel O");
             break;
    case 'U':console.log("vowel U");
             break;
    default:console.log("consonent");
    
    }
//5.how to use truthy and falsy values in javascript with example
//6.how to use ternary operator in javascript
// =>(condition)?statement 1:statement2;
//example:
let a=5;
let b=10;
a>b?console.log(a):console.log(b);
//7.write a code for loops in array
const a1=[10,20,30,40,50];
for(let i=0;i<a1.length;i++){
    console.log(a1[i]);
    
}

//8.while , do while,for ,for each ,for of loop with example
let n=10;
let j=1;
while(j<=n){
    console.log(j);
    j++;
}

let k=1;
do{
    console.log(k*k);
    k++;
    


}while(k<=n);


//diiference
//how to use map and filter functions in javascript


//1.what is arrow function
//=>





