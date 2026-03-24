import { ITodo } from '../../models/Todo'


export const getTodosApi = async (): Promise<ITodo[]> => {
  try {
     await new Promise(resolve => setTimeout(resolve, 4000));
     const response =  await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3');
     if (!response.ok){
      throw new Error (`HTTP error! status: ${response.status}`);
     }
      const todos:ITodo[] = await response.json();
      return todos;

  } catch (error) {
    console.error('Failed to fetch todos:', error);
     throw error;
  }
}