import { Routes, Route } from "react-router-dom";
import Home from "./home";
import Todo from "./todo";
import Login from "./login";
import Register from "./register";
import Protected from "./protected";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/protected" element={<Protected />} />
      <Route path="/home" element={<Home />} />
      <Route path="/todo" element={<Todo />} />
    </Routes>
  );
}

export default App;