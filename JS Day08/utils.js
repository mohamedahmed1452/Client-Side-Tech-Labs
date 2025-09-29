export default class DataFetcher {
  async getUser(id) {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );
      const user = await response.json();
      console.log('User Data:', user);
    } catch (error) {
      console.error('Error fetching:');
    }
  }
}

export function greetUser(name) {
  return `Hello, ${name}!`;
}
