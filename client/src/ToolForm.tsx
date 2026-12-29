import { useState, type FormEvent } from 'react';
import { categories, accessTypes, createTool, type Tool } from './api';

type Props = { onCreated: (tool: Tool) => void; disabled: boolean };

export function ToolForm({ onCreated, disabled }: Props) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [charCount, setCharCount] = useState(0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || disabled) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (key: string) => String(fields.get(key) ?? '').trim();
    const title = value('title');
    const url = value('url');
    const description = value('description');
    if (!title) return setError('Введите название инструмента.');
    if (!/^https?:\/\//i.test(url) || !URL.canParse(url)) {
      return setError('Введите ссылку с http:// или https://.');
    }
    if (!description) return setError('Добавьте короткое описание.');

    setError('');
    setSaving(true);
    try {
      const created = await createTool({
        title, url, description, category: value('category'), access: value('access'),
      });
      onCreated(created);
      form.reset();
      setCharCount(0);
    } catch (reason) {
      setError(reason instanceof Error && reason.message === '400'
        ? 'Проверьте поля и адрес сайта.'
        : 'Не удалось сохранить инструмент. Проверьте соединение с сервером и повторите.');
    } finally {
      setSaving(false);
    }
  }

  return <form onSubmit={submit} noValidate onChange={() => setError('')}>
    <h2>Новый инструмент</h2>
    <fieldset disabled={disabled || saving}>
      <label>Название<input name="title" placeholder="Например, ChatGPT" maxLength={80} required /></label>
      <label>Ссылка<input name="url" type="url" placeholder="https://" maxLength={500} required /></label>
      <div className="pair">
        <label>Категория<select name="category">{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <label>Доступ<select name="access">{accessTypes.map(a => <option key={a}>{a}</option>)}</select></label>
      </div>
      <label>
        Описание
        <textarea
          name="description"
          rows={3}
          placeholder="Для чего вы его используете?"
          maxLength={240}
          required
          onChange={event => setCharCount(event.target.value.length)}
        />
        <small>{charCount} / 240</small>
      </label>
      {error && <div role="alert">{error}</div>}
      <button>{saving ? 'Сохраняем…' : 'Добавить инструмент'}</button>
    </fieldset>
  </form>;
}
