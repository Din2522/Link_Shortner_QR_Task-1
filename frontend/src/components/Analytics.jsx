import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Analytics({ shortUrl }) {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const slug = shortUrl.split('/').pop();
    async function fetchAnalytics() {
      const res = await axios.get(`http://localhost:5000/api/analytics/${slug}`);
      setAnalytics(res.data);
    }
    fetchAnalytics();
  }, [shortUrl]);

  if (!analytics) return null;

  return (
    <div className="mt-6 bg-white p-4 rounded shadow w-full max-w-lg">
      <h2 className="text-xl font-semibold mb-2">Link Analytics</h2>
      <p><strong>Short URL:</strong> <a href={shortUrl} className="text-blue-600" target="_blank" rel="noreferrer">{shortUrl}</a></p>
      <p><strong>Clicks:</strong> {analytics.clicks}</p>
      <p><strong>Created At:</strong> {new Date(analytics.createdAt).toLocaleString()}</p>
    </div>
  );
}
