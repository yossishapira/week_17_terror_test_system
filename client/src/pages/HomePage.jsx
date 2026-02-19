import { useState, useEffect } from 'react';
import { receivingEvents } from '../api/api';
import EventTable from '../components/EventTable';

export default function HomePage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function getAll() {
      const data = await receivingEvents()
      setEvents(data)
    }
    getAll()
  }, [])


  return (
    <div className="space-y-4">
      <h1 className="text-xl  font-semibold text-neutral-900">Terror Data System</h1>
      <EventTable events={events} />
    </div>
  );
}
