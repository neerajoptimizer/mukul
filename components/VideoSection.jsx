const VIDEO_ID = '4Z1BTkX-P9g';

export default function VideoSection() {
  return (
    <section className="video-sec" id="video">
      <div className="container">
        <span className="eyebrow">Watch</span>
        <h2 className="title">Dholera Ka Sach — what is Dholera? (Part 1)</h2>
        <div className="video-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
            title="Dholera Ka Sach – Part 1, AskMukul"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="video-link"><a href={`https://youtu.be/${VIDEO_ID}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>
      </div>
    </section>
  );
}
