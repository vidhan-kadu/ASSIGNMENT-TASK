import { useLocation, Link } from "react-router-dom";

export default function BookingSuccess() {
  const { state } = useLocation();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Seat Booked Successfully! 🎉</h1>

      <h3>Booking ID: {state.bookingId}</h3>

      <p><b>Name:</b> {state.name}</p>
      <p><b>Email:</b> {state.email}</p>
      <p><b>Mobile:</b> {state.mobile}</p>

      <Link to="/">
        <button style={{ marginTop: "20px" }}>Back to Movies</button>
      </Link>
    </div>
  );
}
