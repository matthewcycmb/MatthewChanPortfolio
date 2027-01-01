'use client';

import { type ReactNode, useRef } from 'react';
import Image from '@/components/portfolio-image';
import type { PortfolioPhoto } from '@/content/photos';

export function PhotoLink({ photo, children, className, label }: { photo: PortfolioPhoto; children: ReactNode; className: string; label?: string }) {
  // Native dialog restoration avoids a delayed close handler stealing focus from the next photo.
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <a className={className} href={photo.src} aria-label={label} aria-haspopup="dialog" onClick={(event) => { event.preventDefault(); event.currentTarget.focus({ preventScroll: true }); dialog.current?.showModal(); }}>
      {children}
    </a>
    <dialog ref={dialog} className="photo-dialog" aria-label={photo.alt} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button className="photo-close" onClick={() => dialog.current?.close()} aria-label="Close photo">×</button>
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="90vw" />
      {photo.caption && <p>{photo.caption}</p>}
    </dialog>
  </>;
}

export function Photo({ photo, variant = 'print', previewCaption, sizes }: { photo: PortfolioPhoto; variant?: 'print' | 'thumbnail'; previewCaption?: string; sizes?: string }) {
  const thumbnailShape = photo.height > photo.width * 1.8 ? 'photo-thumbnail-tall' : photo.width > photo.height ? 'photo-thumbnail-wide' : '';
  return <figure className={`photo-figure ${variant === 'thumbnail' ? `photo-thumbnail ${thumbnailShape}` : photo.height > photo.width ? 'photo-portrait' : ''}`}>
    <PhotoLink className="photo-print" photo={photo} label={`Enlarge photo: ${photo.alt}`}>
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes ?? (variant === 'thumbnail' ? '144px' : '(max-width: 600px) 85vw, 510px')} style={variant === 'thumbnail' ? { objectFit: photo.fit ?? 'cover' } : undefined} />
    </PhotoLink>
    {(previewCaption || photo.caption) && <figcaption>{previewCaption || photo.caption}</figcaption>}
  </figure>;
}
