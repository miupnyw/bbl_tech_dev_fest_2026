const API_URL = import.meta.env.VITE_API_URL

export interface Item {
  id: string
  name: string
  description?: string
  createdAt: string
}

export interface NewItem {
  name: string
  description?: string
}

export async function getItems(): Promise<Item[]> {
  const res = await fetch(`${API_URL}/api/items`)
  if (!res.ok) throw new Error(`Failed to load items (${res.status})`)
  return res.json()
}

export async function createItem(data: NewItem): Promise<Item> {
  const res = await fetch(`${API_URL}/api/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Failed to create item (${res.status})`)
  return res.json()
}
