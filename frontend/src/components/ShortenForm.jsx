import { useState } from 'react';
import axios from 'axios';

export default function ShortenForm({ setShortUrl }) {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/shorten', {
        originalUrl,
        custom: customSlug || undefined,
      });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred');
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col bg-white p-6 rounded shadow w-full max-w-lg">
      <input
        required
        type="url"
        placeholder="Enter long URL"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        className="mb-3 p-2 border rounded"
      />
      <input
        type="text"
        placeholder="Custom slug (optional)"
        value={customSlug}
        onChange={(e) => setCustomSlug(e.target.value)}
        className="mb-3 p-2 border rounded"
      />
      {error && <p className="text-red-600 mb-3">{error}</p>}
      <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-800 text-white p-2 rounded">
        {loading ? 'Shortening...' : 'Shorten'}
      </button>
    </form>
  );
}
