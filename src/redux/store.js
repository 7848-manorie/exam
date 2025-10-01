import { configureStore } from "@reduxjs/toolkit";
import roomReducer from "./roomSlice";
import reservationReducer from "./reservationSlice";
import authReducer from "./authSlice"; 

const store = configureStore({
  reducer: {
    rooms: roomReducer,
    reservations: reservationReducer,
    auth: authReducer, 
  },
});

export default store;
