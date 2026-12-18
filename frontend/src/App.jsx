import { Routes, Route, Link, NavLink } from 'react-router-dom';
import { ToastProvider } from './components/Toast.jsx';
import BlogList from './pages/BlogList.jsx';
import BlogForm from './pages/BlogForm.jsx';
import BlogDetail from './pages/BlogDetail.jsx';
import { configError } from './services/api.js';

export default function App() {
  return (
    <ToastProvider>
      <header className="nav">
        <Link to="/" className="brand">Inkwell</Link>
        <nav>
          <NavLink to="/" end>Blogs</NavLink>
          <NavLink to="/new" className="btn primary">Add Blog</NavLink>
        </nav>
      </header>
      <main className="wrap">
        {configError ? <div className="alert"><strong>Configuration error</strong><p>{configError}</p></div> : (
          <Routes>
            <Route path="/" element={<BlogList />} />
            <Route path="/new" element={<BlogForm />} />
            <Route path="/edit/:id" element={<BlogForm />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="*" element={<div className="state">Page not found. <Link to="/">Back to blogs</Link></div>} />
          </Routes>
        )}
      </main>
    </ToastProvider>
  );
}
