// Firebase Realtime Database hook - placeholder
// Replace with actual Firebase config when ready

import { useState, useEffect } from 'react';
import { currentReadings } from '../data/mockData';

/**
 * useFirebase - Hook to subscribe to live sensor data
 * Currently returns mock data; replace with Firebase SDK calls
 */
export function useFirebase() {
  const [data, setData] = useState(currentReadings);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO: Replace with Firebase real-time listener
    // Example:
    //   const db = getDatabase(app);
    //   const ref = dbRef(db, 'sensors/current');
    //   const unsubscribe = onValue(ref, (snapshot) => {
    //     setData(snapshot.val());
    //   });
    //   return () => unsubscribe();

    // Mock: simulate live updates every 30s
    const interval = setInterval(() => {
      setData((prev) => ({
        ...prev,
        temp: parseFloat((prev.temp + (Math.random() - 0.5) * 0.2).toFixed(1)),
        humidity: parseFloat((prev.humidity + (Math.random() - 0.5) * 0.5).toFixed(1)),
        noise: parseFloat((25 + Math.random() * 8).toFixed(1)),
        lastUpdated: new Date().toISOString(),
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return { data, loading, error };
}

export default useFirebase;
