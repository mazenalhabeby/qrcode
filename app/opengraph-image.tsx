import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'QR Code Studio - Create Custom QR Codes';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #581c87 50%, #1e1b4b 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
        }}
      >
        {/* QR Code Icon */}
        <div
          style={{
            width: '300px',
            height: '300px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '30px',
            display: 'flex',
            flexWrap: 'wrap',
            padding: '30px',
            gap: '20px',
            marginRight: '60px',
          }}
        >
          {/* Corner squares */}
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'white',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: '40px', height: '40px', background: '#7c3aed', borderRadius: '8px' }} />
          </div>
          <div style={{ width: '60px', height: '80px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.7 }} />
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.5 }} />
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.6 }} />
          </div>
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'white',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: '40px', height: '40px', background: '#7c3aed', borderRadius: '8px' }} />
          </div>

          {/* Middle row */}
          <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.5 }} />
          <div style={{ width: '60px', height: '60px', background: 'white', borderRadius: '50%' }} />
          <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.5 }} />

          {/* Bottom row */}
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'white',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: '40px', height: '40px', background: '#7c3aed', borderRadius: '8px' }} />
          </div>
          <div style={{ width: '60px', height: '80px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.6 }} />
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.5 }} />
          </div>
          <div style={{ width: '80px', height: '80px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.7 }} />
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.5 }} />
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.6 }} />
            <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', opacity: 0.5 }} />
          </div>
        </div>

        {/* Text Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '72px',
              fontWeight: 'bold',
              color: 'white',
              lineHeight: 1.1,
            }}
          >
            QR Code Studio
          </div>
          <div
            style={{
              fontSize: '32px',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.4,
            }}
          >
            Create Beautiful QR Codes
            <br />
            with Custom Styles & Logos
          </div>

          {/* Feature tags */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
            <div
              style={{
                background: 'rgba(255,255,255,0.15)',
                padding: '10px 24px',
                borderRadius: '20px',
                color: 'white',
                fontSize: '18px',
              }}
            >
              Free
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.15)',
                padding: '10px 24px',
                borderRadius: '20px',
                color: 'white',
                fontSize: '18px',
              }}
            >
              No Signup
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.15)',
                padding: '10px 24px',
                borderRadius: '20px',
                color: 'white',
                fontSize: '18px',
              }}
            >
              Print Ready
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
