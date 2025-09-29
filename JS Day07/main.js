// 1- Write a function that greets a user, using a default parameter for the name.
// function greets(name = 'user') {
//   console.log(`hello, ${name}`);
// }

// greets('Mohamed');
// 2- Write a function that calculates the total price with a default tax rate parameter.
// function totalPrice(price, tax = 0.2) {
//   return price - price * tax;
// }
// console.log(totalPrice(50000));

// 3- Write a function that creates a user object, using a default role parameter.

// function createObj(uName, uAddress, uRole = 'role') {
//   return {
//     name: uName,
//     address: uAddress,
//     role: uRole,
//   };
// }
// const obj1 = createObj('Mohamed', 'Cairo');
// console.log(obj1);

// 4- Write a function that multiplies any number of arguments using the rest operator.
// function multipliesNo(...nums) {
//   return nums.reduce((n1, n2) => n1 * n2, 1);
// }
// console.log(multipliesNo(2, 2, 3, 5, 999, 8, 6));

// 5- Write a function that multiplies the first argument by the sum of all the rest using the rest operator.
// function multipliesFirest(first,...nums) {
//   return nums.reduce((n1, n2) => n1 + n2, 0) * first;
// }
// console.log(multipliesFirest(1,2,3,4));

// 6- Write a function that takes a variable number of strings and returns them as a single array using the rest operator.
// function covStrToArr(...stringNunmbers) {
//   return stringNunmbers;
// }
// console.log(covStrToArr('hello','mohamed','Ahmed'));

// 7- Create a new array by combining two arrays using the spread operator.
// function combineArr(arr1, arr2) {
//   return [...arr1, ...arr2];
// }
// console.log(combineArr([1, 2, 3, 4], [5, 6, 7, 8]));

// 8- Copy an array using the spread operator.
// function copyArr(arr) {
//   return [...arr];
// }
// arr = [1, 2, 3, 4];
// newArr = copyArr(arr);
// newArr.push(50);
// console.log(arr);
// console.log(newArr);

// 9- Merge two objects into one using the spread operator.

// function mergeObjs(obj1, obj2) {
//   return { ...obj1, ...obj2 };
// }
// obj1 = {
//   name: 'mohamed',
//   age: 23,
// };
// obj2 = {
//   salary: 4000,
//   gender: 'male',
// };

// let objMerged = mergeObjs(obj1, obj2);
// console.log(objMerged);

// 10- Update a property in an object using the spread operator to create a new object.
// const user = {
//   name: 'Mohamed',
//   email: 'mohamed@gmail.com',
//   role: 'user',
// };
// console.log(user);
// const updatedUser = {
//   ...user,
//   role: 'admin',
// };
// console.log(updatedUser);

// 11- Destructure an array to get the first and second elements into variables.
// let arr = [10, 20, 30, 40, 50];
// let [val1, val2] = arr;
// console.log(`first val=${val1} and second val=${val2}`);

// 12- Destructure an array to get the first element and the rest into another array.

// let arr = [10, 20, 30, 40, 50];
// let [val1,...arr1] = arr;
// console.log(val1);
// console.log(arr1);

// 13- Destructure an object to extract two properties into variables.
// let obj = {
//   id: 10,
//   name: 'Mohamed',
//   age: 23,
//   address: 'cario',
// };
// let { id, name } = obj;
// console.log(`id = ${id} and name is ${name}`);

// 14- Destructure an object and rename the extracted properties.
// const user = {
//   id: 101,
//   name: 'Mohamed',
//   email: 'mohamed@gmail.com',
// };

// const { id: userId, name: fullName, email: userEmail } = user;
// console.log(userId);

// 15- Write a function that takes an object as a parameter and uses destructuring in the parameter list to extract specific properties.
// const user = {
//   name: 'Mohamed',
//   email: 'mohamed@example.com',
//   role: 'admin',
//   age: 25,
// };
// function userExtract({ name: userName, email, role }) {
//   console.log(`Name: ${userName}`);
//   console.log(`Email: ${email}`);
//   console.log(`Role: ${role}`);
// }

// userExtract(user);
