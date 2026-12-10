import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';

export const alt = `${profile.name}, ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#0b1020',
          color: '#e2e8f0',
          fontFamily: 'monospace',
        }}
      >
        <div style={{ fontSize: 28, color: '#94a3b8' }}>{'// Hello, I am'}</div>
        <div style={{ fontSize: 88, fontWeight: 700, color: '#4ade80', marginTop: 12 }}>{profile.name}</div>
        <div style={{ fontSize: 36, color: '#22d3ee', marginTop: 16 }}>{profile.tagline}</div>
        <div style={{ fontSize: 28, color: '#cbd5e1', marginTop: 40 }}>mahanyas.vercel.app</div>
      </div>
    ),
    size,
  );
}
