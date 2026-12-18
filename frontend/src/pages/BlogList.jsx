import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs, deleteBlog, errMsg } from '../services/api.js';
import { useToast } from '../components/Toast.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Media from '../components/Media.jsx';

const preview = (t) => { const w = t.trim().split(/\s+/); return w.length > 30 ? w.slice(0, 30).join(' ') + '…' : t; };

export default function BlogList() {
  const toast = useToast();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { const id = setTimeout(() => setQuery(search.trim()), 400); return () => clearTimeout(id); }, [search]);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setBlogs(await getBlogs(query)); } catch (e) { setError(errMsg(e)); } finally { setLoading(false); }
  }, [query]);
  useEffect(() => { load(); }, [load]);

  const remove = async () => {
    setBusy(true);
    try { await deleteBlog(target.id); toast('Blog deleted.'); setTarget(null); await load(); }
    catch (e) { toast(errMsg(e), 'error'); setTarget(null); } finally { setBusy(false); }
  };

  return (
    <>
      <div className="page-head">
        <h1>{query ? `Results for “${query}”` : 'Latest posts'}</h1>
        {!loading && !error && <p>{blogs.length} {blogs.length === 1 ? 'post' : 'posts'}</p>}
      </div>
      <div className="toolbar">
        <input type="search" placeholder="Search by title, author or content" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search blogs" />
        <Link to="/new" className="btn primary">Add Blog</Link>
      </div>
      {loading && <div className="state"><span className="spinner" /> Loading blogs…</div>}
      {!loading && error && <div className="alert"><strong>Couldn’t load blogs</strong><p>{error}</p><button className="btn" onClick={load}>Try again</button></div>}
      {!loading && !error && blogs.length === 0 && (
        <div className="state">{query ? <>No blogs match “{query}”.</> : <>No blogs yet. <Link to="/new">Write the first one.</Link></>}</div>
      )}
      {!loading && !error && blogs.length > 0 && (
        <div className="grid">
          {blogs.map((b) => (
            <article className="card" key={b.id}>
              {b.imageUrl ? <Media blog={b} /> : <div className="ph" aria-hidden="true" style={{ background: `hsl(${((Number(b.id) || 1) * 67) % 360} 40% 36%)` }}>{b.title.charAt(0).toUpperCase()}</div>}
              <div className="body">
                <h2>{b.title}</h2>
                <p className="meta">By {b.author}{b.videoUrl ? ' · includes video' : ''}</p>
                <p>{preview(b.content)}</p>
                <div className="row">
                  <Link className="btn" to={`/blog/${b.id}`}>View Details</Link>
                  <Link className="btn" to={`/edit/${b.id}`}>Edit</Link>
                  <button className="btn danger" onClick={() => setTarget(b)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      {target && <ConfirmDialog title={target.title} busy={busy} onConfirm={remove} onCancel={() => setTarget(null)} />}
    </>
  );
}