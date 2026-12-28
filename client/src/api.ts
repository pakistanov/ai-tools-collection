export const categories = ['Текст', 'Код', 'Изображения', 'Видео', 'Звук', 'Другое'];
export const accessTypes = ['Бесплатный', 'Условно-бесплатный', 'Платный'];

export type NewTool = {
  title: string;
  url: string;
  category: string;
  access: string;
  description: string;
};
export type Tool = NewTool & { id: number };

export async function getTools(): Promise<Tool[]> {
  const response = await fetch('/api/tools');
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

export async function createTool(tool: NewTool): Promise<Tool> {
  const response = await fetch('/api/tools', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tool),
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}
