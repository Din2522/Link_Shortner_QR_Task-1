import { useEffect, useState } from 'react';
import axios from 'axios';

export default function QRModal({ shortUrl, onClose }) {
  const [qrCode, setQrCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchQRCode() {
      try {
        setLoading(true);
        const slug = shortUrl.split('/').pop();
        const res = await axios.get(`http://localhost:5000/api/qr/${slug}`);
        setQrCode(res.data.qr);
      } catch (err) {
        setError('Failed to generate QR code');
      } finally {
        setLoading(false);
      }
    }

    if (shortUrl) {
      fetchQRCode();
    }
  }, [shortUrl]);

  if (!shortUrl) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">QR Code</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl">
            &times;
          </button>
        </div>
        
        {loading ? (
          <p className="text-center">Generating QR code...</p>
        ) : error ? (
          <p className="text-red-500 text-center">{error}</p>
        ) : (
          <div className="text-center">
            <img src={qrCode} alt="QR Code" className="mx-auto" />
            <p className="mt-2 text-sm text-gray-600 break-all">{shortUrl}</p>
            <a 
              href={qrCode} 
              download={`qrcode-${shortUrl.split('/').pop()}.png`}
              className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Download QR Code
            </a>
          </div>
        )}
      </div>
    </div>
  );
}