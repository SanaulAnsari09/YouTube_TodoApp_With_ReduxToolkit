import { configureStore } from "@reduxjs/toolkit";
import todosReducers from "../feature/todo";

const store = configureStore({
  reducer: {
    todos: todosReducers,
  },
});

export default store;
