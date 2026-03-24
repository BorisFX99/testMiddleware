import { TLoginData } from "../../models/form";

export const apiLogin = async (email: string, password:string): Promise<TLoginData> => {
  try {
     const result:TLoginData = await new Promise((resolve) => {
      setTimeout(()=> {
        resolve({email, password});
       }, 4000)
      })
     return result;

  } catch (error) {
    console.error('Failed to fetch form:', error);
     throw error;
  }
}