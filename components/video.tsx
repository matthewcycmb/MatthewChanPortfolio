export function Video({ id, title, label }: { id: string; title: string; label: string }) {
  return <>
    <div className="demo">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={title}
        loading="eager"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
    <noscript><p className="video-fallback"><a href={`https://www.youtube.com/watch?v=${id}`}>{label}</a></p></noscript>
  </>;
}
