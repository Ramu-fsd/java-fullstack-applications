import { useMemo, useState } from 'react';
import { dashboard, type RecordItem } from './data';

export default function App() {
  const [active, setActive] = useState(dashboard.labels[0]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState('');
  const pageSize = 5;
  const filtered = useMemo(() => dashboard.rows.filter((row: RecordItem) =>
    Object.values(row).some(value => value.toLowerCase().includes(query.toLowerCase()))
  ), [query]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  function changeTab(tab: string) {
    setActive(tab);
    setPage(1);
    setNotice(`${tab} view selected`);
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">F</span><div><strong>Foundry</strong><small>PORTFOLIO DEMO</small></div></div>
        <p className="nav-caption">WORKSPACE</p>
        <nav aria-label="Main navigation">
          {dashboard.labels.map((label, index) =>
            <button className={active === label ? 'nav-item active' : 'nav-item'} key={label} onClick={() => changeTab(label)}>
              <span className="nav-icon">{['◫','▤','◷'][index % 3]}</span>{label}
            </button>
          )}
        </nav>
        <div className="sidebar-foot"><span className="avatar">RB</span><div><strong>Rama Boya</strong><small>Portfolio workspace</small></div></div>
      </aside>
      <section className="main-area">
        <header className="topbar"><div><span className="eyebrow">{dashboard.domain} / WORKSPACE</span><h1>{dashboard.name}</h1></div><div className="top-actions"><span className="environment">DEMO DATA</span><button className="icon-button" aria-label="Notifications" onClick={() => setNotice('You are all caught up.')}>♧</button></div></header>
        <div className="content">
          <div className="welcome-row"><div><h2>{active}</h2><p>{dashboard.description}</p></div><button className="primary-button" onClick={() => setNotice('This action is a UI demonstration. Connect an API to persist changes.')}>＋ New action</button></div>
          {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}
          <section className="metrics" aria-label="Key performance indicators">
            {dashboard.items.map((item, index) => <article className="metric-card" key={item.label}><div className="metric-top"><span>{item.label}</span><span className="metric-symbol">{['↗','◉','▦','◇'][index]}</span></div><strong>{item.value}</strong><small className={item.note.startsWith('-') ? 'muted' : 'positive'}>{item.note}</small></article>)}
          </section>
          <section className="panel">
            <div className="panel-heading"><div><h3>{active === dashboard.labels[0] ? 'Latest records' : `${active} records`}</h3><p>Search and inspect the sample data below.</p></div><label className="search"><span>⌕</span><input value={query} onChange={event => {setQuery(event.target.value); setPage(1);}} placeholder="Search records..." /></label></div>
            <div className="table-wrap"><table><thead><tr>{dashboard.columns.map((column: string) => <th key={column}>{column}</th>)}</tr></thead><tbody>
              {visible.map((row: RecordItem, index: number) => <tr key={`${Object.values(row)[0]}-${index}`}>{dashboard.columns.map((column: string, cell: number) => <td key={column}>{cell === dashboard.columns.length - 1 ? <span className={`status status-${row[column].toLowerCase().replace(/[^a-z]+/g,'-')}`}>{row[column]}</span> : row[column]}</td>)}</tr>)}
              {visible.length === 0 && <tr><td className="empty" colSpan={dashboard.columns.length}>No records match your search.</td></tr>}
            </tbody></table></div>
            <div className="table-footer"><span>Showing {filtered.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} records</span><div className="pagination"><button disabled={page === 1} onClick={() => setPage(value => value - 1)}>Previous</button><span>{page} / {pageCount}</span><button disabled={page >= pageCount} onClick={() => setPage(value => value + 1)}>Next</button></div></div>
          </section>
          <footer>Illustrative portfolio application · Synthetic data · React + TypeScript</footer>
        </div>
      </section>
    </main>
  );
}
