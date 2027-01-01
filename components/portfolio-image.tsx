'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

export default function PortfolioImage({ src, alt, unoptimized, ...props }: Omit<ImageProps, 'onError'>) {
  const [failedSrc, setFailedSrc] = useState<ImageProps['src']>();
  const useOriginal = failedSrc === src;

  // Retry once with the public file. Remounting also retries SVGs that already used the original.
  return <Image
    {...props}
    key={useOriginal ? 'original' : 'preview'}
    src={src}
    alt={alt}
    unoptimized={unoptimized || useOriginal}
    onError={useOriginal ? undefined : () => setFailedSrc(src)}
  />;
}
