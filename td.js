// const clothingProducts = [
//     { id: 1, name: "T-Shirt", price: 499, category: "Men" },
//     { id: 2, name: "Dress", price: 1999, category: "Women" },
//     { id: 3, name: "Jeans", price: 1299, category: "Men" },
//     { id: 4, name: "Skirt", price: 999, category: "Women" },
//     { id: 5, name: "Jacket", price: 2999, category: "Men" },
//     { id: 6, name: "Blazer", price: 3499, category: "Women" },
//     { id: 7, name: "Sweater", price: 1499, category: "Men" },
//     { id: 8, name: "Shorts", price: 799, category: "Women" },
//     { id: 9, name: "Shirt", price: 899, category: "Men" },
//     { id: 10, name: "Trousers", price: 1199, category: "Women" }
// ];

const users = [
  { name: "Asha", age: 17, skills: ["html", "css"] },
  { name: "Ravi", age: 24, skills: ["js", "react"] },
  { name: "Mia", age: 30, skills: ["python"] },
  { name: "Sam", age: 22, skills: ["js", "node"] }
];

const adult = users.filter((adt) => {
  if (adt.age >= 18) {
    return adt
  }
})
console.log(adult)

adult.forEach((per) => {
  console.log(`${per.name} knows ${per.skills.length} skills `)
})

const skill = users.reduce((acc, user) => {
  user.skills.forEach(skil => {
    acc[skil] = (acc[skil] || 0) + 1;
    
  })
  return acc
},{})

console.log(skill)
