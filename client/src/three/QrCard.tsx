import { useEffect, useMemo, useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import { CanvasTexture, SRGBColorSpace } from 'three';
import type { ThreeElements } from '@react-three/fiber';
import QRCode from 'qrcode';

/** Draws the printed table card (cream, burgundy, real QR code) into a canvas texture. */
function useCardTexture(url: string, venue: string) {
  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 600;
    c.height = 860;
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);

  useEffect(() => {
    const c = texture.image as HTMLCanvasElement;
    const ctx = c.getContext('2d')!;
    const draw = async () => {
      await document.fonts?.ready;
      ctx.fillStyle = '#FFF8EE';
      ctx.fillRect(0, 0, 600, 860);
      ctx.fillStyle = '#6B0F1A';
      ctx.fillRect(0, 0, 600, 150);
      ctx.fillStyle = '#FFF8EE';
      ctx.font = '600 30px Manrope, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ZAYTABLE', 300, 90);
      ctx.fillStyle = '#21150F';
      ctx.font = 'italic 64px "Instrument Serif", serif';
      ctx.fillText(venue, 300, 240);
      ctx.font = '500 26px Manrope, sans-serif';
      ctx.fillStyle = '#76655B';
      ctx.fillText('Scan to see today’s menu', 300, 290);
      const qr = document.createElement('canvas');
      await QRCode.toCanvas(qr, url, { width: 360, margin: 1, color: { dark: '#21150F', light: '#FFF8EE' } });
      ctx.drawImage(qr, 120, 340, 360, 360);
      ctx.font = '600 22px Manrope, sans-serif';
      ctx.fillStyle = '#6B0F1A';
      ctx.fillText('No app needed · Table 12', 300, 770);
      texture.needsUpdate = true;
    };
    draw();
  }, [texture, url, venue]);

  return texture;
}

export function QrCard({ url, venue = 'Kora Café', ...props }: ThreeElements['group'] & { url: string; venue?: string }) {
  const map = useCardTexture(url, venue);
  const ref = useRef(null);
  return (
    <group ref={ref} {...props}>
      <RoundedBox args={[1.2, 1.72, 0.04]} radius={0.06} smoothness={4} castShadow>
        <meshStandardMaterial color="#6B0F1A" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0, 0.022]}>
        <planeGeometry args={[1.12, 1.64]} />
        <meshStandardMaterial map={map} roughness={0.75} />
      </mesh>
    </group>
  );
}
