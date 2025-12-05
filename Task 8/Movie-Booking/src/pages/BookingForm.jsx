import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  function handleSubmit(e) {
    e.preventDefault();

    const bookingId = Math.floor(Math.random() * 1000000);

    navigate("/success", {
      state: { ...form, bookingId }
    });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Seat</h2>

      <form onSubmit={handleSubmit} style={{ width: "300px" }}>
        <input
          type="text"
          placeholder="Name"
          required
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        /><br /><br />

        <input
          type="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        /><br /><br />

        <input
          type="text"
          placeholder="Mobile"
          required
          value={form.mobile}
          onChange={e => setForm({ ...form, mobile: e.target.value })}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
