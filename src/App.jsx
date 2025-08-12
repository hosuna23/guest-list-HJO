import { useState } from "react";
import "./App.css";
import GetGuests from "./hooks/GetGuests";
import GetGuestDetails from "./hooks/GetGuestDetails";

const API_BASE =
  "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2505-ftb-ct-web-pt/guests";

function App() {
  const [selectedGuestId, setSelectedGuestId] = useState(null);

  const {
    guests,
    loading: loadingGuests,
    error: errorGuests,
  } = GetGuests(API_BASE);

  const {
    guest: selectedGuest,
    loading: loadingGuest,
    error: errorGuest,
  } = GetGuestDetails(
    selectedGuestId ? `${API_BASE}/${selectedGuestId}` : null
  );

  console.log("Guests:", guests);
  console.log("Selected Guest ID:", selectedGuestId);
  console.log("Selected Guest:", selectedGuest);

  if (loadingGuests) return <h2>Loading guest list...</h2>;
  if (errorGuests) return <h2>{errorGuests}</h2>;
  if (!guests || guests.length === 0) return <h2>No guests found.</h2>;

  return (
    <main className="App">
      <h1>Guest List</h1>
    <div className="header-row">
      <span className="header-name">Name</span>
      <span className="header-email">Email</span>
    </div>

      {}
      {!selectedGuestId ? (
        <ul>
          {guests.map((guest) => (
            <li
             
              key={guest.id}
              onClick={() => setSelectedGuestId(guest.id)}
              style={{ cursor: "pointer", marginBottom: "1rem" }}
            >
              <strong>{guest.name}</strong> — {guest.email}
            </li>
          ))}
        </ul>
      ) : loadingGuest ? (
        <h2>Loading guest details...</h2>
      ) : errorGuest ? (
        <h2>{errorGuest}</h2>
      ) : (
        <div className="guest-card">
          <h2>{selectedGuest.name}</h2>
          <p>Email: {selectedGuest.email}</p>
          <p>Phone: {selectedGuest.phone}</p>
          <p>Bio: {selectedGuest.bio}</p>
          <p>Job: {selectedGuest.job}</p>
          <button onClick={() => setSelectedGuestId(null)}>Back</button>
        </div>
      )}
    </main>
  );
}

export default App;
