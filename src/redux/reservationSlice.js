import { createSlice } from "@reduxjs/toolkit";

// Initial state for reservations
const initialState = {
  data: [
    // Sample reservations (You can replace this with actual data from your database)
    {
      id: 1,
      roomId: 101,
      checkIn: "2025-10-01",
      checkOut: "2025-10-07",
    },
    {
      id: 2,
      roomId: 102,
      checkIn: "2025-10-05",
      checkOut: "2025-10-12",
    },
  ],
};

const reservationSlice = createSlice({
  name: "reservations",
  initialState,
  reducers: {
    addReservation: (state, action) => {
      state.data.push(action.payload); // Add a new reservation
    },
    cancelReservation: (state, action) => {
      // Remove the reservation by id
      state.data = state.data.filter((reservation) => reservation.id !== action.payload);
    },
    updateReservation: (state, action) => {
      // Find the reservation by id and update its details
      const index = state.data.findIndex((reservation) => reservation.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = { ...state.data[index], ...action.payload }; // Merge the updated data
      }
    },
  },
});

export const { addReservation, cancelReservation, updateReservation } = reservationSlice.actions;
export default reservationSlice.reducer;
