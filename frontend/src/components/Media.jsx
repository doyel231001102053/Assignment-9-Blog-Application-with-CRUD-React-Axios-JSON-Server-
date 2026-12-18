const yt = (u) => { const m = u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/); return m && `https://www.youtube.com/embed/${m[1]}`; };
export default function Media({ blog, full }) {
  const embed = blog.videoUrl && yt(blog.videoUrl);
  return (
    <>
      {blog.imageUrl && <img className="media" src={blog.imageUrl} alt={blog.title} onError={(e) => (e.currentTarget.style.display = 'none')} />}
      {full && blog.videoUrl && (embed
        ? <iframe className="media video" src={embed} title="Video" allowFullScreen />
        : <video className="media video" src={blog.videoUrl} controls />)}
    </>
  );
}
