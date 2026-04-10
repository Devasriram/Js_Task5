//Task 1: E-commerce Cart System

let cart1 = [
  {name1: "Shirt", price: 500},
  {name1: "Shoes", price: 1500},
  {name1: "pant", price: 1100}
  
]

let cart2 = [
  {name2: "Watch", price: 2000}
]

cart1.push({name1: "belt", price: 300});

cart1.pop()

let cart=[...cart1, ...cart2];;
console.log(cart);

let totalPrice=0

for(a of cart){

    totalPrice+=a.price

}
console.log(totalPrice);

//Task 2: User Profile Management

let user = {
  name2: "Deva",
  role: "Developer",
  salary: 20000
}

let update = {
  role: "FullStack Developer",
  salary: 60000
}


let profile={ ...user, ...update};

let {name2,role,salary} = profile

console.log(`${name2} is now a ${role} earning ${salary}`);

//Task 3: Function with Rest Operator (Team Score System)

function teamScore(teamName, ...scores){

    console.log("Team name: "+teamName);
      console.log("Scores: ", scores);

let totalScrore=0;
    for(a of scores){

       totalScrore+=a
    }
let highest = Math.max(...scores);

  console.log("Total Score:", totalScrore);
  console.log("Highest Score:", highest);
    
}

teamScore("RCVK",56,80,91,77,100,120)


//Task 4: Nested Data Extraction (API Response Simulation)

let apiData = {
  user: {
    name_a: "Deva",
    address: {
      city: "Chennai",
      pincode: 600113,
      state :"Tamil Nadu"
    }
  }
}

let{ user: {
    name_a,
    address: {
      city,
      pincode,
      state
    }
  } }=apiData

console.log(`${name_a} lives in ${city} - ${pincode}, ${state}`);

//Task 5: Array Dashboard (Admin Panel)

let users = ["Aravind", "Bala", "Charu", "Deva", "Ezhil"]

users.splice(2,2,"Chinna","Devi")

console.log(users);



let sliceVal=users.slice(0,3);

console.log(sliceVal);

console.log(users.includes("Bala"));

console.log(users.indexOf("Ezhil"));

//Task 6: Data Cleaning Tool

let messyData = [1, 2, [3, 4, [5]], null, undefined, "hello"]

let flatVal = messyData.flat(Infinity)

let cleanData = flatVal.filter(flatVal => flatVal != null);

console.log(cleanData);


//Task 7: Sorting Bug Fix (Real Industry Issue ⚠️)

let prices = [1000, 200, 50, 5000]

let sortVal= prices.sort()

console.log(sortVal);
//JavaScript converts numbers to strings and then performs lexicographical (dictionary) comparison.


//Task 8: Analytics Report Generator

let orders = [
  {id:1, amount:400},
  {id:2, amount:300},
  {id:3, amount:1100}
]

let totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);

console.log("Total Revenue:", totalRevenue);

//Task 9: Inventory System (Advanced)


let inventory1 = ["Laptop", "Mouse", "Keyboard"];
let inventory2 = ["Monitor", "Printer"];

inventory1.push("Headphones");

console.log("After adding item:", inventory1);


inventory1.pop();
console.log("After removing item:", inventory1);



inventory1.splice(1,1,"Gaming Mouse");

console.log("After update:", inventory1);



console.log("Laptop exists:", inventory1.includes("Laptop"));

let finalInventory = [...inventory1, ...inventory2];

console.log(finalInventory);

//Task 10: Interview Level Challenge 🔥

function processData(...data){

    let flatData = data.flat(Infinity);
      let uniqueData = [...new Set(flatData)];

        uniqueData.sort((a,b) => a - b);

          return uniqueData;



}


console.log(processData(1,2,[3,4],[5,[6]]));










