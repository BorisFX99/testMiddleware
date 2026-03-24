import { ITodo } from "../models/Todo";
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getAllTodos } from "./Thunks/todosThunks";

interface ITodosState {
  todos: ITodo[];
  loading: boolean;
  error: string | null;

}

export const initialState: ITodosState = {
 todos:[],
 loading: false,
 error:null,
};

const todosSlice = createSlice ({
// Имя слайса используется как ключ в корневом состоянии
  name: 'todos',
  initialState,
  reducers: {},
  selectors: {
        getTodosSelector: (state) => state,
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllTodos.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllTodos.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Неизвестная ошибка'; // fallback;
            })
            .addCase(getAllTodos.fulfilled, (state, action) => {
                state.loading = false;
                state.todos = action.payload;
            })
    }
})

export const { getTodosSelector } = todosSlice.selectors;
export default todosSlice;