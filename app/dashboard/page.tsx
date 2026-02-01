'use client';
import { useState } from 'react';
import { signOut } from 'next-auth/react';

export default function DashboardPage() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setMessage('');
    setUploadedImage(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      
      if (res.ok) {
        setMessage(`✅ ${data.message}`);
        setUploadedImage(`/api/images/${data.filename}`);
      } else {
        setMessage(`❌ ${data.error}`);
      }
    } catch (err) {
      setMessage('❌ Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', padding: '2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h1 style={{ fontSize: '2rem', margin: 0 }}>
              📸 PhotoResizer Pro - Dashboard
            </h1>
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              style={{
                padding: '0.5rem 1rem',
                background: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: '600'
              }}
            >
              Logout
            </button>
          </div>
          
          <p style={{ color: '#666', marginBottom: '2rem' }}>
            Upload photos for automatic resizing (100x100px)
          </p>

          <form onSubmit={handleUpload}>
            <div style={{
              border: '2px dashed #ddd',
              borderRadius: '10px',
              padding: '2rem',
              textAlign: 'center',
              marginBottom: '1.5rem'
            }}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                style={{ marginBottom: '1rem' }}
              />
              <p style={{ color: '#999', fontSize: '0.875rem' }}>
                Supported: JPG, PNG, GIF
              </p>
            </div>

            <button
              type="submit"
              disabled={!file || loading}
              style={{
                width: '100%',
                padding: '1rem',
                background: loading ? '#ccc' : '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Processing...' : 'Upload & Resize'}
            </button>
          </form>

          {message && (
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              background: message.startsWith('✅') ? '#e8f5e9' : '#ffebee',
              border: `1px solid ${message.startsWith('✅') ? '#c8e6c9' : '#ffcdd2'}`,
              borderRadius: '5px'
            }}>
              {message}
            </div>
          )}

          {uploadedImage && (
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              background: '#f9f9f9',
              borderRadius: '5px',
              textAlign: 'center'
            }}>
              <h3 style={{ marginTop: 0, fontSize: '1.125rem' }}>Resized Image:</h3>
              <img 
                src={uploadedImage} 
                alt="Resized" 
                style={{ 
                  border: '2px solid #ddd', 
                  borderRadius: '5px',
                  maxWidth: '100%'
                }} 
              />
              <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}>
                Dimensions: 100x100px
              </p>
            </div>
          )}

          <div style={{
            marginTop: '2rem',
            padding: '1rem',
            background: '#f9f9f9',
            borderRadius: '5px',
            fontSize: '0.875rem',
            color: '#666'
          }}>
            <strong>ℹ️ Info:</strong> Images are processed using ImageMagick convert command.
            Processing typically takes 1-2 seconds.
          </div>
        </div>
      </div>
    </div>
  );
}