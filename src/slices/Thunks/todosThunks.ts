import { createAsyncThunk } from "@reduxjs/toolkit";
import { getTodosApi } from "../../store/api/todosApi";

export const getAllTodos = createAsyncThunk(
   "todos/getAll",
   async () => {
       return await getTodosApi();
   },
);