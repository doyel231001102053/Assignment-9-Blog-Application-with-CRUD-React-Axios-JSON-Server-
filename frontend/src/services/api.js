import axios from 'axios';

export const API_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

export const configError = !API_URL
  ? 'VITE_API_URL is not set. Add it to frontend/.env (local) or Vercel Environment Variables (production), then rebuild.'
  : import.meta.env.PROD && /localhost|127\.0\.0\.1/.test(API_URL)
    ? 'VITE_API_URL points to localhost in a production build. Set it to your deployed backend URL and redeploy.'
    : null;

const api = axios.create({ baseURL: API_URL, timeout: 15000 });

export function errMsg(e) {
  if (e.response) {
    return e.response.status === 404 ? 'Not found (404). The blog may have been deleted.' : `The server returned an error (${e.response.status}).`;
  }
  if (e.code === 'ECONNABORTED') return 'The request timed out. The server may be waking up; try again in a moment.';
  return `Cannot reach the API at ${API_URL}. Check that the backend is running and that CORS allows this site.`;
}

const has = (b, q) => [b.title, b.author, b.content].some((f) => (f || '').toLowerCase().includes(q));

export const getBlogs = async (q = '') => {
  const { data } = await api.get('/blogs', { params: { q: q || undefined, _sort: 'id', _order: 'desc' } });
  return q ? data.filter((b) => has(b, q.toLowerCase())) : data; // keep matches in title/author/content only
};
export const getBlog = (id) => api.get(`/blogs/${id}`).then((r) => r.data);
export const createBlog = (b) => api.post('/blogs', { ...b, createdAt: new Date().toISOString() }).then((r) => r.data);
export const updateBlog = (id, b) => api.put(`/blogs/${id}`, { ...b, updatedAt: new Date().toISOString() }).then((r) => r.data);
export const deleteBlog = (id) => api.delete(`/blogs/${id}`);
