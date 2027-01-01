import { Award } from 'lucide-react';

export default function Ribbon({ onPicture = false, label }: { onPicture?: boolean; label?: string }) {
  return (
    <span className={onPicture ? 'ribbon ribbon-on' : 'ribbon'} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} title={label}>
      <Award size={18} />
    </span>
  );
}
