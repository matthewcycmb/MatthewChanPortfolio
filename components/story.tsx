import Link from 'next/link';
import { readStory } from '@/lib/content';

export function Story({ slug, as: Tag = 'p' }: { slug: string; as?: 'p' | 'li' }) {
  return <>{readStory(slug).map((paragraph, index) => <Tag key={index}>{paragraph.split(/(\[[^\]\n]+\]\([^\s)]+\)|\*\*[^*]+\*\*|\n)/g).map((part, partIndex) => {
    // Keep a word boundary when the mobile layout hides a line break.
    if (part === '\n') return [' ', <br key={partIndex} />];
    const internal = part.match(/^\[([^\]]+)\]\((\/[a-z][\w/-]*(?:#[\w-]+)?)\)$/);
    if (internal) return <Link key={partIndex} href={internal[2]}>{internal[1]}</Link>;
    const link = part.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/);
    if (link) return <a key={partIndex} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>;
    return part.startsWith('**') && part.endsWith('**') ? <strong key={partIndex}>{part.slice(2, -2)}</strong> : part;
  })}</Tag>)}</>;
}
