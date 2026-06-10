import {
  BrowserRouter,
  Routes,
  Route
  }
  from "react-router-dom";
  
  import Login from "./pages/Login";
  import Dashboard from "./pages/Dashboard";
  import Projects from "./pages/Projects";
  import Tasks from "./pages/Tasks";
  import Reports from "./pages/Reports";
  import Analytics from "./pages/Analytics";
  
  function App()
  {
  return(
  
  <BrowserRouter>
  
  <Routes>
  
  <Route
  path="/login"
  element={<Login/>}
  />
  
  <Route
  path="/"
  element={<Dashboard/>}
  />
  
  <Route
  path="/projects"
  element={<Projects/>}
  />
  
  <Route
  path="/tasks"
  element={<Tasks/>}
  />
  
  <Route
  path="/reports"
  element={<Reports/>}
  />
  
  <Route
  path="/analytics"
  element={<Analytics/>}
  />
  
  </Routes>
  
  </BrowserRouter>
  
  )
  }
  
  export default App;