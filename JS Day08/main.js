// 1. Create a module file called 'utils.js' that exports a function named 'greetUser' which takes a name parameter and returns "Hello, [name]!". Then import and use this function in another file.

// import { greetUser } from './utils.js';
// console.log(greetUser('Mohamed'));

// 2. Write a Promise that resolves after 2 seconds with the message "Task completed!". Use .then() to log the result to the console.

// const myPromise = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("Task completed!");
//   }, 2000);
// });

// myPromise.then((msg) => {
//   console.log(msg);
// });

// 3. Create an async function called 'waitAndGreet' that uses setTimeout with a Promise to wait 1 second, then returns "Welcome!".

// async function waitAndGreet() {

//   await new Promise((resolve) => setTimeout(resolve, 1000));
//   return "Welcome!";
// }
// waitAndGreet().then((message) => {
//   console.log(message);
// });

// 4. Write an async function that fetches user data from 'https://jsonplaceholder.typicode.com/users/1' and logs the user's name and email to the console.

// async function fetchedData() {
//   try {
//     const fetched = await fetch('https://jsonplaceholder.typicode.com/users/1');
//     const user = await fetched.json();
//     console.log(`name:  ${user.name}`);
//     console.log(`email:  ${user.email}`);
//   } catch (error) {
//     console.log("Error");

// }
// }

// fetchedData();

// 5. Create a function that fetches the first 3 posts from 'https://jsonplaceholder.typicode.com/posts' and returns only their titles as an array.

// async function FetchingData(params) {
//   try {
//     const fetched = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const posts = await fetched.json();
//     const titles = posts.slice(0, 3).map((x) => x.title);
//     console.log(titles);
//   } catch (error) {
//     console.log('Error');
//   }
// }
// FetchingData();

// 6. Create a simple timer function using Promise that counts from 1 to 3, logging each number after 1 second intervals.
// async function timer() {
//   for (let i = 1; i <= 3; i++) {
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     console.log(i);
//   }
// }

// timer();

// 7. Write a function that safely parses JSON data with try/catch. Test it with both valid JSON string '{"name": "Omar"}' and invalid JSON '{name: Omar}'.
// function safeParseJson(jsonString) {
//   try {
//     const data = JSON.parse(jsonString);
//     console.log('Parsed successfully:', data);
//     return data;
//   } catch (error) {
//     console.error('Invalid JSON:');
//     return null;
//   }
// }

// safeParseJson('[{"name": "Omar"}]');

// safeParseJson('{name: Omar}');

// 8. Create an async function that fetches data from 'https://jsonplaceholder.typicode.com/users/1/todos', converts it to JSON, and returns the count of completed todos.

// async function countCompletedTodos() {
//   try {
//     const response = await fetch(
//       'https://jsonplaceholder.typicode.com/users/1/todos'
//     );
//     const todos = await response.json();

//     const completedCount = todos.filter((todo) => todo.completed).length;

//     console.log(completedCount);
//   } catch (error) {
//     console.error('Error fetching todos:', error);
//     console.log(0);
//   }
// }
// countCompletedTodos();

// 9. Build a simple module that exports a default class called 'DataFetcher' with a method 'getUser(id)' that fetches and returns user data from the JSONPlaceholder API

// import DataFetcher from './utils.js';

// const fetcher = new DataFetcher();

// fetcher.getUser(1);
