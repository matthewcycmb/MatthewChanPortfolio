import Link from 'next/link';
import { konvoUpdates } from '@/content/konvo';

export function WritingList() {
  const entries = konvoUpdates.filter(update => !update.template).reverse();
  return <ul className="writing-list" role="list">
    {entries.map(({ id, title, date, month }) => <li key={id}>
      <Link href={`/work/konvo#update-${id}`}>{title}</Link>
      <time dateTime={date}>{month}</time>
    </li>)}
  </ul>;
}
