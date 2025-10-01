import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms } from "../redux/roomSlice";
import RoomDetails from "./RoomDetails";

export default function RoomList() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((s) => s.rooms);

  const [sortOption, setSortOption] = useState("");
  const [filterAvailable, setFilterAvailable] = useState("all");
  const [searchType, setSearchType] = useState("");

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  let filteredRooms = [...data];
  if (filterAvailable !== "all") {
    filteredRooms = filteredRooms.filter((r) =>
      filterAvailable === "available" ? r.available : !r.available
    );
  }
  if (searchType) {
    filteredRooms = filteredRooms.filter((r) =>
      r.type.toLowerCase().includes(searchType.toLowerCase())
    );
  }

  if (sortOption === "priceLowHigh") {
    filteredRooms.sort((a, b) => a.price - b.price);
  } else if (sortOption === "priceHighLow") {
    filteredRooms.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Available Rooms</h2>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <select
          className="border p-2 rounded w-full md:w-1/3"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="priceLowHigh">Price: Low to High</option>
          <option value="priceHighLow">Price: High to Low</option>
        </select>

        <select
          className="border p-2 rounded w-full md:w-1/3"
          value={filterAvailable}
          onChange={(e) => setFilterAvailable(e.target.value)}
        >
          <option value="all">All</option>
          <option value="available">Available</option>
          <option value="booked">Booked</option>
        </select>

        <input
          type="text"
          placeholder="Search by room type..."
          className="border p-2 rounded w-full md:w-1/3"
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
        />
      </div>

      {filteredRooms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <RoomDetails key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No rooms match your criteria.</p>
      )}
    </div>
  );
}
