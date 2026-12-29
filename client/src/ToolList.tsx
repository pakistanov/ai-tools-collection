import { categories, type Tool } from './api';

type Props = { tools: Tool[]; query: string; onQuery: (text: string) => void };

function searchTools(tools: Tool[], query: string): Tool[] {
  const term = query.trim().toLowerCase();

  return tools.filter(tool =>
    [tool.title, tool.description, tool.category].some(field =>
      field.toLowerCase().includes(term)
    )
  );
}

export function ToolList({ tools, query, onQuery }: Props) {
  const matches = searchTools(tools, query);
  return <>
    <div className="bar">
      <h2>Коллекция <span>{tools.length}</span></h2>
      <input type="search" aria-label="Поиск по коллекции" placeholder="Поиск по коллекции"
        value={query} onChange={event => onQuery(event.target.value)} />
    </div>
    {!tools.length ? <div className="empty">
      <svg width="112" viewBox="0 0 112 90" aria-hidden="true">
        <rect x="14" y="12" width="55" height="65" rx="9" fill="#bad9cf" transform="rotate(-13 42 44)"/>
        <rect x="40" y="14" width="55" height="65" rx="9" fill="#d4f895" stroke="#285745" strokeWidth="2" transform="rotate(10 65 44)"/>
        <path d="M68 26Q69 44 87 46Q69 48 68 66Q66 48 48 46Q66 44 68 26" fill="#204c40"/>
      </svg>
      <h2>Коллекция пока пуста</h2><p>Добавьте первый инструмент через форму.</p>
    </div> : !matches.length ? <div className="empty">
      <h2>Ничего не найдено</h2><button onClick={() => onQuery('')}>Сбросить поиск</button>
    </div> : <ul>{matches.map(tool => <li key={tool.id}>
      <div className="row">
        <div className={'icon color' + categories.indexOf(tool.category)} aria-hidden="true">{tool.title[0]}</div>
        <div><h3><a href={tool.url} target="_blank" rel="noopener noreferrer">{tool.title} ↗</a></h3>
        <small>{new URL(tool.url).hostname}</small></div>
      </div>
      <p>{tool.description}</p>
      <div className="tags"><span>{tool.category}</span><span>{tool.access}</span></div>
    </li>)}</ul>}
  </>;
}
