import React, { useState } from "react";
import movie1 from "./assets/movie1-coolie.jpg";
import movie2 from "./assets/movie2-retro.jpg";
import movie3 from "./assets/movie3-vikram.jpg";
import "./App.css";

const movies = [
  { id: 1, name: "Coolie", price: 300, image: movie1, totalSeats: 20, unavailableSeats: [2,5,7] },
  { id: 2, name: "Retro", price: 250, image: movie2, totalSeats: 25, unavailableSeats: [1,4,10] },
  { id: 3, name: "Vikram", price: 200, image: movie3, totalSeats: 30, unavailableSeats: [3,8,15] },
];

function MovieBooking() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    payment: "online",
    seatsSelected: [],
  });
  const [showModal, setShowModal] = useState(false);

  const handleMovieSelect = (movie) => {
    setSelectedMovie(movie);
    setFormData((prev) => ({ ...prev, seatsSelected: [] }));
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleSeat = (seatNumber) => {
    if (selectedMovie.unavailableSeats.includes(seatNumber)) return; // can't select unavailable
    setFormData((prev) => {
      if (prev.seatsSelected.includes(seatNumber)) {
        return { ...prev, seatsSelected: prev.seatsSelected.filter(s => s !== seatNumber) };
      } else {
        return { ...prev, seatsSelected: [...prev.seatsSelected, seatNumber] };
      }
    });
  };

  const calculateTotal = () => {
    return selectedMovie ? selectedMovie.price * formData.seatsSelected.length : 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || formData.seatsSelected.length === 0) {
      alert("⚠️ Fill all details and select at least 1 seat!");
      return;
    }
    alert(
      `✅ Booking Confirmed!\n\nDear ${formData.name},\nYour booking for ${selectedMovie.name} is confirmed.\nSeats: ${formData.seatsSelected.join(", ")}\nTotal Cost: ₹${calculateTotal()}\nPayment: ${formData.payment.toUpperCase()}`
    );
    setShowModal(false);
  };

  return (
    <div className="movie-container">
      <h1>🎬 Movie Ticket Booking 🎬</h1>
      <div className="movie-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img src={movie.image} alt={movie.name} />
            <h2>{movie.name}</h2>
            <p>Price: ₹{movie.price} / seat</p>
            <button onClick={() => handleMovieSelect(movie)}>Book Now</button>
          </div>
        ))}
      </div>

      {showModal && selectedMovie && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Booking: {selectedMovie.name}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label>Choose Seats:</label>
              <div className="seats-grid">
                {Array.from({ length: selectedMovie.totalSeats }, (_, i) => i + 1).map((seat) => (
                  <div
                    key={seat}
                    className={`seat 
                      ${selectedMovie.unavailableSeats.includes(seat) ? "unavailable" : ""} 
                      ${formData.seatsSelected.includes(seat) ? "selected" : ""}`}
                    onClick={() => toggleSeat(seat)}
                  >
                    {seat}
                  </div>
                ))}
              </div>
              <select name="payment" value={formData.payment} onChange={handleChange}>
                <option value="online">Online</option>
                <option value="offline">Pay at Counter</option>
              </select>
              <h3>Total: ₹{calculateTotal()}</h3>
              <button type="submit">Confirm Booking</button>
              <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieBooking;
