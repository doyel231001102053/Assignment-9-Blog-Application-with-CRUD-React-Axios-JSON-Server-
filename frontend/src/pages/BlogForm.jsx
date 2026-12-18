import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getBlog, createBlog, updateBlog, errMsg } from '../services/api.js';
import { useToast } from '../components/Toast.jsx';

const MAX = 1000;
const words = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const isUrl = (u) => { try { return /^https?:$/.test(new URL(u).protocol); } catch { return false; } };
const empty = { title: '', author: '', content: '', imageUrl: '', videoUrl: '' };

export default function BlogForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(!!id);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    getBlog(id).then((b) => setForm({ ...empty, ...b })).catch((e) => setLoadError(errMsg(e))).finally(() => setLoading(false));
  }, [id]);

  const count = words(form.content);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required.';
    if (!form.author.trim()) e.author = 'Author is required.';
    if (!form.content.trim()) e.content = 'Content is required.';
    else if (count > MAX) e.content = `Content is ${count - MAX} words over the ${MAX}-word limit.`;
    if (form.imageUrl && !isUrl(form.imageUrl)) e.imageUrl = 'Enter a valid http(s) URL.';
    if (form.videoUrl && !isUrl(form.videoUrl)) e.videoUrl = 'Enter a valid http(s) URL.';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const data = { ...form, title: form.title.trim(), author: form.author.trim(), content: form.content.trim() };
    try {
      if (id) await updateBlog(id, data); else await createBlog(data);
      toast(id ? 'Blog updated.' : 'Blog added.');
      nav('/');
    } catch (e) { toast(errMsg(e), 'error'); } finally { setSaving(false); }
  };

  if (loading) return <div className="state"><span className="spinner" /> Loading blog…</div>;
  if (loadError) return <div className="alert"><strong>Couldn’t load this blog</strong><p>{loadError}</p><Link className="btn" to="/">Back to blogs</Link></div>;

  const field = (k, label, props = {}) => (
    <label>{label}
      <input value={form[k]} onChange={set(k)} {...props} />
      {errors[k] && <span className="err">{errors[k]}</span>}
    </label>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h1>{id ? 'Edit blog' : 'Add blog'}</h1>
      {field('title', 'Title')}
      {field('author', 'Author')}
      <label>Content
        <textarea rows="10" value={form.content} onChange={set('content')} />
        <span className={count > MAX ? 'err' : 'hint'}>{MAX - count >= 0 ? `${MAX - count} words remaining` : `${count - MAX} words over the limit`}</span>
        {errors.content && <span className="err">{errors.content}</span>}
      </label>
      {field('imageUrl', 'Image URL (optional)', { type: 'url', placeholder: 'https://…' })}
      {field('videoUrl', 'Video URL (optional, YouTube or direct file)', { type: 'url', placeholder: 'https://…' })}
      <div className="row">
        <Link className="btn" to="/">Cancel</Link>
        <button className="btn primary" disabled={saving}>{saving ? 'Saving…' : id ? 'Save changes' : 'Add blog'}</button>
      </div>
    </form>
  );
}
