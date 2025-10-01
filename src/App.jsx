import React from "react";
import { Provider } from "react-redux"; 
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import store from "./redux/store";
import Navbar from "./components/Navbar";
import RoomList from "./components/RoomList";
import ReservationForm from "./components/ReservationForm"; 
import ReservationList from "./components/ReservationList"; 
import PrivateRoute from "./components/PrivateRoute"; 
import Login from "./components/Login"; 

function App() {
  return (
    <Provider store={store}> 
      <Router>
        <Navbar /> 
        <Routes>
          <Route path="/" element={<RoomList />} />
          <Route path="/rooms" element={<RoomList />} />
          <Route
            path="/reservations"
            element={<PrivateRoute><ReservationList /></PrivateRoute>}
          />
          <Route
            path="/reserve"
            element={<PrivateRoute><ReservationForm /></PrivateRoute>}
          />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
