import { useState, useEffect, useCallback } from "react";
import { venuesApi } from "../api/api";

export function useVenueDetails(id) {
  const [venue, setVenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchVenue = useCallback(
    async (isRefetch = false) => {
      if (!id) return;
      try {
        if (!isRefetch) setLoading(true);
        const data = await venuesApi.getOne(id);
        setVenue(data);
      } catch (err) {
        setError(err.message || "Failed to load venue details.");
      } finally {
        if (!isRefetch) setLoading(false);
      }
    },
    [id],
  );

  useEffect(() => {
    fetchVenue();
  }, [fetchVenue]);

  return { venue, loading, error, refetchVenue: () => fetchVenue(true) };
}
