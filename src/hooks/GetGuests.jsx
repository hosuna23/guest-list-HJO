import { useEffect, useState } from "react";

export default function GetGuests(url) {
  const [guests, setGuests] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGuests = async () => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        console.log("Full API response:", data);

        // ✅ FIX HERE — unwrap the "data" array
        setGuests(data.data);
      } catch (err) {
        console.error(err);
        setError("Error loading guest list.");
      } finally {
        setLoading(false);
      }
    };

    fetchGuests();
  }, [url]);

  return { guests, loading, error };
}
