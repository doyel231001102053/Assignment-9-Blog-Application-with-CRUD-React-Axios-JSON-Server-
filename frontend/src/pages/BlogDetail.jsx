import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getBlog, deleteBlog, errMsg } from '../services/api.js';
import { useToast } from '../components/Toast.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Media from '../components/Media.jsx';

export default function BlogDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState('');
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => { getBlog(id).then(setBlog).catch((e) => setError(errMsg(e))); }, [id]);

  const remove = async () => {
    setBusy(true);
    try { await deleteBlog(id); toast('Blog deleted.'); nav('/'); } catch (e) { toast(errMsg(e), 'error'); setAsk(false); setBusy(false); }
  };

  if (error) return <div className="alert"><strong>Couldn’t load this blog</strong><p>{error}</p><Link className="btn" to="/">Back to blogs</Link></div>;
  if (!blog) return <div className="state"><span className="spinner" /> Loading blog…</div>;
  return (
    <article className="detail">
      <Link to="/">← All blogs</Link>
      <h1>{blog.title}</h1>
      <p className="meta">By {blog.author} · {new Date(blog.createdAt || Date.now()).toLocaleDateString()}</p>
      <Media blog={blog} full />
      <p className="content">{blog.content}</p>
      <div className="row">
        <Link className="btn" to={`/edit/${blog.id}`}>Edit</Link>
        <button className="btn danger" onClick={() => setAsk(true)}>Delete</button>
      </div>
      {ask && <ConfirmDialog title={blog.title} busy={busy} onConfirm={remove} onCancel={() => setAsk(false)} />}
    </article>
  );
}
