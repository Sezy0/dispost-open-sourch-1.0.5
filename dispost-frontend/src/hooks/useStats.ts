import { useState, useEffect } from 'react';

interface StatsData {
  active_users: number;
  posts_managed: number;
  platforms: number;
  uptime: number;
}

interface UseStatsReturn {
  stats: StatsData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const FALLBACK_STATS: StatsData = {
  active_users: 0,
  posts_managed: 0,
  platforms: 3,
  uptime: 99.9
};

export function useStats(): UseStatsReturn {
  const [stats, setStats] = useState<StatsData | null>(FALLBACK_STATS); // Start with fallback to prevent layout shift
  const [loading, setLoading] = useState(false); // Don't start in loading state
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async (showLoading = false) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      setError(null);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
      const response = await fetch(`${apiUrl}/stats`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // Add timeout to prevent hanging requests
        signal: AbortSignal.timeout(5000), // Reduced to 5 seconds timeout
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.success && result.data) {
        setStats(result.data);
      } else {
        // Use fallback data if API returns error but response is OK
        console.warn('API returned unsuccessful response, using fallback data');
        if (!stats) {
          setStats(FALLBACK_STATS);
        }
      }
    } catch (err) {
      console.warn('Failed to fetch stats from API:', err);
      setError('Failed to load real-time statistics');
      // Keep existing stats if available, otherwise use fallback
      if (!stats) {
        setStats(FALLBACK_STATS);
      }
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    // Initial fetch in background without loading state
    fetchStats(false);

    // Refresh stats every 5 minutes in background
    const interval = setInterval(() => fetchStats(false), 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return {
    stats,
    loading,
    error,
    refetch: () => fetchStats(true) // Show loading when manually refetching
  };
}
