import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { cancelReservation, updateReservation } from "../redux/reservationSlice";

export default function ReservationList() {
    const dispatch = useDispatch();
    const reservations = useSelector((state) => state.reservations.data); // Access reservations from store

    // State to hold updated reservation data (for editing)
    const [editReservation, setEditReservation] = useState({
        id: null,
        checkIn: "",
        checkOut: "",
    });

    // Handle update changes
    const handleChange = (e) => {
        setEditReservation({ ...editReservation, [e.target.name]: e.target.value });
    };

    // Handle form submit to update reservation
    const handleUpdate = (e) => {
        e.preventDefault();
        if (editReservation.id && editReservation.checkIn && editReservation.checkOut) {
            dispatch(updateReservation(editReservation));
            setEditReservation({ id: null, checkIn: "", checkOut: "" }); // Clear the form
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Reservations</h2>

            {/* Edit reservation form */}
            {editReservation.id && (
                <div className="bg-yellow-100 p-4 rounded-lg shadow-md mb-4">
                    <h3 className="text-lg font-semibold">Update Reservation</h3>
                    <form onSubmit={handleUpdate} className="space-y-3">
                        <input
                            type="date"
                            name="checkIn"
                            value={editReservation.checkIn}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="date"
                            name="checkOut"
                            value={editReservation.checkOut}
                            onChange={handleChange}
                            className="border p-2 rounded"
                        />
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                        >
                            Update Reservation
                        </button>
                    </form>
                </div>
            )}

            <div className="space-y-3">
                {reservations.length === 0 ? (
                    <p>No reservations found.</p> // Message when there are no reservations
                ) : (
                    reservations.map((res) => (
                        <div
                            key={res.id}
                            className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md"
                        >
                            <p>
                                Room: <span className="font-medium">{res.roomId}</span> | {res.checkIn} → {res.checkOut}
                            </p>

                           <div>
                             <button
                                onClick={() =>
                                    setEditReservation({
                                        id: res.id,
                                        checkIn: res.checkIn,
                                        checkOut: res.checkOut,
                                    })
                                }
                                className="bg-yellow-500 hover:bg-yellow-600 me-3 text-white px-3 py-1 rounded"
                            >
                                Update
                            </button>

                            <button
                                onClick={() => dispatch(cancelReservation(res.id))}
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                            >
                                Cancel
                            </button>
                           </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
