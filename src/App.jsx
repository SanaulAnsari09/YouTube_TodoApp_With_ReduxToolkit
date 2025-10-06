import React, { useState } from "react";
import {
  FiPlus,
  FiTrash2,
  FiEdit2,
  FiCheckCircle,
  FiCircle,
  FiInfo,
} from "react-icons/fi";
import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import {
  addTodoItem,
  deleteTodoItem,
  toggleCompletionTask,
  updateTodoItem,
} from "./feature/todo";

function App() {
  const [textItem, setTextItem] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const todos = useSelector(({ todos }) => todos);
  const dispatch = useDispatch();

  const addItemHandler = () => {
    if (!textItem) {
      return null;
    }
    dispatch(addTodoItem(textItem));
    setTextItem("");
  };

  const updateItemHandler = (id, text) => {
    setTextItem(text);
    setUpdatingId(id);
  };

  const dispatchUpdateHandler = () => {
    dispatch(updateTodoItem({ id: updatingId, text: textItem }));
    setTextItem("");
    setUpdatingId(null);
  };

  console.log(todos);

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1 className="title">Todo List</h1>
        <div className="input-row">
          <input
            type="text"
            placeholder="Add a new todo..."
            className="todo-input"
            value={textItem}
            onChange={(e) => setTextItem(e.target.value)}
          />
          {updatingId ? (
            <button className="add-btn" onClick={dispatchUpdateHandler}>
              Update
            </button>
          ) : (
            <button className="add-btn" onClick={addItemHandler}>
              <FiPlus size={18} />
              Add
            </button>
          )}
        </div>
        <ul className="todo-list">
          {todos?.map((todo) => {
            return (
              <li className="todo-item" key={todo.id}>
                <div className="todo-left">
                  {todo.completed ? (
                    <button
                      onClick={() =>
                        dispatch(toggleCompletionTask({ id: todo.id }))
                      }
                    >
                      <FiCheckCircle size={20} className="icon-completed" />
                    </button>
                  ) : (
                    <button
                      className="status-btn"
                      onClick={() =>
                        dispatch(toggleCompletionTask({ id: todo.id }))
                      }
                    >
                      <FiCircle size={20} className="icon-pending" />
                    </button>
                  )}
                  <span
                    className={`todo-text ${todo.completed ? "completed-text" : ""}`}
                  >
                    {todo.text}
                  </span>
                  <span
                    className={`status-badge ${todo.completed ? "completed" : "pending"}`}
                  >
                    {todo.completed ? "Completed" : "Pending"}
                  </span>
                </div>

                <div className="todo-actions">
                  <button
                    className="action-btn edit-btn"
                    onClick={() => updateItemHandler(todo.id, todo.text)}
                  >
                    <FiEdit2 size={16} />
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => dispatch(deleteTodoItem({ id: todo.id }))}
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default App;
