import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

/** A crisp vector QR code in the brand's colours (generated here, so it stays sharp at any size and in print). */
export function QrCode({
  value,
  dark = '#21150F',
  light = '#FFF8EE',
  label,
  className = '',
}: {
  value: string;
  dark?: string;
  light?: string;
  label: string;
  className?: string;
}) {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    let live = true;
    QRCode.toString(value, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark, light } }).then((s) => live && setSvg(s));
    return () => {
      live = false;
    };
  }, [value, dark, light]);
  return (
    <div
      role="img"
      aria-label={label}
      className={`aspect-square [&>svg]:block [&>svg]:h-full [&>svg]:w-full ${className}`}
      // the SVG is generated locally by the qrcode library from our own URLs
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
