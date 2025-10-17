import React from "react";
import { Provider } from "react-redux";
import store from "./app/store.js"; // Assuming your Redux store is exported from './store'
import TodoApp from "./components/TodoApp.jsx"; // Your component that uses useSelector

function App() {
  return (
    <Provider store={store}>
      <TodoApp />
    </Provider>
  );
}

export default App;
