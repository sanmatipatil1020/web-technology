//ecmascript-documentation /rulebook for javascript
// const accountid=100;//if we use the const we can not re-declare and re-initialize
// accountid=200;
// console.log(accountid);

  let a=10;
  var b=20;

  {
   let a=100;
     var b=200;
    console.log(a,b);//in case of var and we can re-declare and re-initialize
                        //but in case of using var there is problem of block of scope means var change the value of variable outside its scope
  }
console.log(a,b);

//variable declaration
let ac_id=100;
console.log(ac_id);
console.log(typeof(ac_id));


let ac_name="sanmati";
console.log(ac_name);
console.log(typeof(ac_name));


let isActive_ac=true;
console.log(isActive_ac);
console.log(typeof(isActive_ac));


let balance=null;
console.log(balance);
console.log(typeof(balance));


let s=Symbol(ac_id);
console.log(s);
console.log(typeof(s));



let number;
console.log(number);
console.log(typeof(number));



let bigint=1000000000000000n;
console.log(bigint);
console.log(typeof(bigint));


//activity no-1 : display student information
let  stu_name="Sanmati Patil";
let email="sanmatipatil@gmail.com";
let age=21;
let PRN="23UAM101";
let branch="CSE(AIML)";
console.table({"Name":stu_name,"Email":email,"Age":age,"PRN":PRN,"Branch":branch})

//activity n0-2:check number odd/even
const n1=101;
if(n1 %2==0){
    console.log("even");
    document.write("even")
    
}
else{
    console.log("odd");
      document.write("odd"+"<br>")
    
}
//activity no-3:student pass or fail
let marks=50;
if(marks>35){
    console.log("result:pass");
    document.write("result:pass"+"<br>")
    
}
else{
    console.log("result:fail");
    document.write("result:fail"+"<br>")
    
}

//activity no-4:display numbers

let n=10;
for(i=1;i<=n;i++){
    console.log(i);
    document.write(i+"<br>")
    
}

//activity no-5
let x=10;
let y=x;
console.log(x,y);
x=100;
console.log(x,y);













