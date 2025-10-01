export default function RoomDetails({ room }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 border hover:shadow-xl transition">
      <h5 className="text-lg font-semibold">{room.type}</h5>
      <p className="text-gray-600">Price: <span className="font-medium">₹{room.price}</span></p>
      <p className={`mt-2 ${room.available ? "text-green-600" : "text-red-600"}`}>
        {room.available ? "Available" : "Booked"}
      </p>
    </div>
  );
}
