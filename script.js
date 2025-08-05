// let a = 10;
// let b = 20;
// [a,b] = [b,a];
// console.log(a);
// console.log(b);
// console.log(a+b,a-b,a/b,a*b,a%b)




// const basicSalary = 50000; 
// const hra = basicSalary * 0.40;          
// const da = basicSalary * 0.10;           
// const ta = basicSalary * 0.05;          
// const bonus = basicSalary * 0.08;        
// const tax = basicSalary * 0.10;          
// const pf = basicSalary * 0.12;           
// const otherDeductions = basicSalary * 0.03; 
// const netSalary = basicSalary + hra + da + ta + bonus - tax - pf - otherDeductions;
// console.log(" Basic Salary: ₹" + basicSalary);
// console.log(" HRA: ₹" + hra.toFixed(2));
// console.log(" DA: ₹" + da.toFixed(2));
// console.log(" TA: ₹" + ta.toFixed(2));
// console.log(" Bonus: ₹" + bonus.toFixed(2));
// console.log(" Deductions (Tax + PF + Others): ₹" + (tax + pf + otherDeductions).toFixed(2));
// console.log(" Net Salary: ₹" + netSalary.toFixed(2));




// const oldunits = 275;
// const newunits = 500;
// const consumed_units = newunits - oldunits;
// const bill = consumed_units * 5;
// console.log("unit Consumesed: Unit" + consumed_units);
// console.log("Bill to pay: ₹" + bill)




// let Days = 100;
// let months = parseInt(Days/30);
// let Day = Days%30
// console.log(months);
// console.log(Day);




// let i = 1;
// let ele = document.getElementById('demo')
// while(i<=10){
//     if(i%2==0){
//         ele.innerHTML+="<p style='color:red;'>"+i+"</p>";
//     }
//     else{
//  ele.innerHTML+="<p>"+i+"</p>";
//     }
//     i++;
// }




// j=1;
// do{
//     console.log(j);
//     j++;
// }while (j<=10);




// for(let i=1;i<=10;i++){
//     console.log(i);
// }





// let arr=['Rohan','Aman','Sohan','Rohit'];
// let list= "";
// let ele = document.getElementsByClassName('list');
// for(i=0;i<arr.length;i++){
//     list +="<li>"+arr[i]+"</li>"
// }
// ele.innerHTML=list;




// let arrobj=[
//     {
//         name:"Rohan",
//         age:20
//     },
    
//     {
//         name:"Rohit",
//         age:19

//     }
    
    
// ]

// let ele = document.getElementsByClassName('table')[0];
// let i=1;
// let tbl="<table border='1'>";
//     tbl+=`<tr>
//         <th>name</th>
//         <th>age</th>
//         </tr>`;
// for(let i=0;i<arrobj.length;i++){
//     tbl+= `<tr>
//             <td>${arrobj[i].name}</td>
//             <td>${arrobj[i].age}</td>
//             </tr>`
// }

// tbl+="</Table>";
// ele.innerHTML+=tbl;



// let nm = "Rohit";
// let txt = "";
// for (let i=nm.length-1;i>=0;i--){
//     txt+=nm[i]
// }
// console.log(txt);



// let n=1,sum=0;
// for(n<=100;n++;){
//     sum+=n;
//     console.log(sum);


// }




// document.title="Hello";
// a=10;
// let txt=a>10?"Hello":"Bye";
// console.log(txt);



// let ele = document.getElementById('demo');
// let txt ="";
// let num=1;
// for(let i=1;i<=5;i++){
//     for(let j=1;j<=i;j++){
//         txt += num;
//         num++;
//     }
//     txt += "<br>"
// }
// ele.innerHTML = txt;



// let std={
//     name:"Mohan",
//     cls:12,
//     hindi:45,
//     emg:76,
//     isActive:true,
//     courses:["DSA","WEB"],
//     address:{
//         houseNo:23,
//         street:"near post office"
//     }
// };
// console.log(std.address.street);



function add(a,b){
    console.log(a+b);
}

// let num = add(4,5);
// console.log(num);



// let add = (a,b)=>a+b;
// let num = add(5,4);
// console.log(num);
