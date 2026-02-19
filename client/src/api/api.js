const API_URL = 'http://localhost:3015';

export async function receivingEvents() {
  const res = await fetch(`${API_URL}/api/complaints`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to load complaints');
  return data;
}
