import { createSlice } from "@reduxjs/toolkit";
import { MdDisabledByDefault } from "react-icons/md";

const todosReducers = createSlice({
  name: "todo",
  initialState: [],
  reducers: {
    addTodoItem: (state, action) => {
      state.push({
        id: state.length + 1,
        text: action.payload,
        completed: false,
      });
    },
    updateTodoItem: (state, action) => {
      const todoItem = state.find((todo) => todo?.id == action.payload.id);
      todoItem.text = action.payload.text;
    },
    deleteTodoItem: (state, action) => {
      return state.filter((t) => t.id != action.payload.id);
    },
    toggleCompletionTask: (state, action) => {
      const todo = state.find((t) => t?.id === action.payload.id);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
  },
});

export const {
  addTodoItem,
  updateTodoItem,
  deleteTodoItem,
  toggleCompletionTask,
} = todosReducers.actions;

export default todosReducers.reducer;
