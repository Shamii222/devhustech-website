import { useEffect, useState } from 'react';
import { useApp } from './lib/app.jsx';
import { Quotes } from './lib/api.js';
import Layout from './components/Layout.jsx';
import { Spinner } from './components/ui.jsx';
import Login from './pages/Login.jsx';
import Overview from './pages/Overview.jsx';
import Services from './pages/Services.jsx';
import ProjectsPage from './pages/Projects.jsx';
import QuotesPage from './pages/Quotes.jsx';
import Settings from './pages/Settings.jsx';
import Launch from './pages/Launch.jsx';

const PAGES = { '/': Overview, '/services': Services, '/projects': ProjectsPage, '/quotes': QuotesPage, '/launch': Launch, '/settings': Settings };

export default function App() {
  const { admin, checking, path, go } = useApp();
  const [newCount, setNewCount] = useState(0);
  useEffect(() => { if (!checking && !admin && path !== '/login') go('/login'); }, [admin, checking, path, go]);
  useEffect(() => { if (admin) Quotes.list({ status: 'new', limit: 1 }).then((d) => setNewCount(d.counts?.new || 0)).catch(() => {}); }, [admin, path]);
  useEffect(() => { document.title = 'DevHusTech Admin'; }, []);

  if (checking) return <Spinner />;
  if (!admin) return <Login />;
  const Page = PAGES[path] || Overview;
  return <Layout newCount={newCount}><Page key={path} /></Layout>;
}
