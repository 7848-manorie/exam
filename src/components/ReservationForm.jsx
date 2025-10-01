import { useState } from "react";
import { useDispatch } from "react-redux";
import { addReservation } from "../redux/reservationSlice";  

export default function ReservationForm() {
  const [form, setForm] = useState({ roomId: "", checkIn: "", checkOut: "" });
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.roomId || !form.checkIn || !form.checkOut) return;
    dispatch(addReservation({ ...form, id: Date.now() }));  
    setForm({ roomId: "", checkIn: "", checkOut: "" });
  };

  return (
    <div className="max-w-lg mx-auto mt-6 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Make a Reservation</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Room ID"
          className="border p-2 rounded"
          value={form.roomId}
          onChange={(e) => setForm({ ...form, roomId: e.target.value })}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={form.checkIn}
          onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={form.checkOut}
          onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Reserve
        </button>
      </form>
    </div>
  );
}
