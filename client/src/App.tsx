import { useEffect, useState } from 'react';
import { getTools, type Tool } from './api';
import { ToolForm } from './ToolForm';
import { ToolList } from './ToolList';

export function App() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [query, setQuery] = useState('');

  async function load() {
    setStatus('loading');
    try {
      setTools(await getTools());
      setStatus('ready');
    } catch {
      setStatus('failed');
    }
  }

  useEffect(() => { void load(); }, []);

  function add(created: Tool) {
    setTools(current => [...current, created]);
    setQuery('');
  }

  return <>
    <header><div className="brand">
      <svg viewBox="0 0 42 42" width="38" aria-hidden="true">
        <rect width="42" height="42" rx="13" fill="#204c40"/>
        <path d="M21 5 Q22 20 37 21 Q22 22 21 37 Q20 22 5 21 Q20 20 21 5" fill="#d4f895"/>
        <circle cx="32" cy="10" r="3" fill="white"/>
      </svg>
      Нейрополка
    </div></header>
    <main>
      <h1>Мои AI-инструменты</h1>
      <div className="layout">
        <ToolForm onCreated={add} disabled={status !== 'ready'} />
        <section aria-label="Коллекция">
          {status === 'loading' && <p role="status">Загружаем коллекцию…</p>}
          {status === 'failed' && <div className="empty" role="alert">
            <h2>Не удалось загрузить коллекцию</h2>
            <p>Проверьте соединение с сервером.</p>
            <button onClick={load}>Повторить загрузку</button>
          </div>}
          {status === 'ready' && <ToolList tools={tools} query={query} onQuery={setQuery} />}
        </section>
      </div>
    </main>
  </>;
}
