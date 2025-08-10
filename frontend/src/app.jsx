import { useState } from 'react';
import ShortenForm from './components/ShortenForm';
import Analytics from './components/Analytics';
import QRModal from './components/QRModal';

export default function App() {
  const [shortUrl, setShortUrl] = useState('');
  const [showQR, setShowQR] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-8">Link Shortener</h1>
      <ShortenForm setShortUrl={setShortUrl} />
      {shortUrl && (
        <div className="mt-4">
          <Analytics shortUrl={shortUrl} />
          <button
            onClick={() => setShowQR(true)}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Show QR Code
          </button>
        </div>
      )}
      {showQR && <QRModal shortUrl={shortUrl} onClose={() => setShowQR(false)} />}
    </div>
  );
}
