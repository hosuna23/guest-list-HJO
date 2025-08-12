import { useEffect, useState } from "react";

export default function GetGuestDetails(url) {
  const [guest, setGuest] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) return;

    const fetchGuest = async () => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        console.log("Single guest response:", data);

       
        setGuest(data.data);
      } catch (err) {
        setError("Error loading guest details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGuest();
  }, [url]);

  return { guest, loading, error };
}
