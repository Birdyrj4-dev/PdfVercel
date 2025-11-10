
import React, { useState } from 'react';

export default function Home() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return setMessage('Choose a PDF file first.');
    setMessage('Uploading...');
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const data = await res.json();
    if (res.ok) setMessage('Done. Saved to: ' + data.downloadPath);
    else setMessage('Error: ' + (data.error || res.statusText));
  }

  return (
    <main style={{ maxWidth: 800, margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>PDF Service (Demo)</h1>
      <form onSubmit={handleUpload}>
        <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
        <button type="submit">Upload & Process</button>
      </form>
      <p>{message}</p>
    </main>
  );
}
