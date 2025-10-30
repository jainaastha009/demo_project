import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Login from "./components/login";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import "./App.css";
import Dashboard from "./components/dashboard";
import Header from "./components/header";
import Sidemenu from "./components/sidemenu";
import Item from "./screens/item";
import Itemgroup from "./screens/itemgroup";
import Stockadjustment from "./screens/stockadjustment";
import Stockalert from "./screens/stockalert";
import Vendor from "./screens/vendor";
import Purchaseorder from "./screens/purchaseorder";
import Customer from "./screens/customer";
import Addform from "./screens/addform";

function AppWrapper() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const location = useLocation();
  const isLoginPage = location.pathname === "/";

  return (
    <>
      {isLoggedIn && !isLoginPage && <Header setIsLoggedIn={setIsLoggedIn} />}
      {isLoggedIn && !isLoginPage && <Sidemenu setIsLoggedIn={setIsLoggedIn} />}

      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/dashboard" />
            ) : (
              <Login
                onLogin={() => {
                  localStorage.setItem("isLoggedIn", "true");
                  setIsLoggedIn(true);
                }}
              />
            )
          }
        />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/Item"
          element={isLoggedIn ? <Item /> : <Navigate to="/" />}
        />
        <Route
          path="/itemgroup"
          element={isLoggedIn ? <Itemgroup /> : <Navigate to="/" />}
        />
        <Route
          path="/stockadjustment"
          element={isLoggedIn ? <Stockadjustment /> : <Navigate to="/" />}
        />
        <Route
          path="/stockalert"
          element={isLoggedIn ? <Stockalert /> : <Navigate to="/" />}
        />
        <Route
          path="/vendor"
          element={isLoggedIn ? <Vendor /> : <Navigate to="/" />}
        />
        <Route
          path="/purchaseorder"
          element={isLoggedIn ? <Purchaseorder /> : <Navigate to="/" />}
        />
        <Route
          path="/customer"
          element={isLoggedIn ? <Customer /> : <Navigate to="/" />}
        />
        <Route
          path="/addform"
          element={isLoggedIn ? <Addform /> : <Navigate to="/" />}
        />
      </Routes>
    </>
  );
}

// Wrap App with Router
function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
