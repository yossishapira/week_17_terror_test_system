import { useState } from 'react';


export default function EventTable({ events }) {

    const [filtered, setFilters] = useState([]);
    function changeForm(key, value) {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    }

    function search(e) {
        e.preventDefault();
    }

    return (
        <div className="space-y-4">

            <div className="flex items-center gap-2">
                <label htmlFor="filter" className="text-sm text-neutral-600">Search</label>
                <input
                    onChange={e => changeForm("text", e.target.value)}
                    className="p-2 border rounded"
                    placeholder="country/city"
                    type="text"
                />

                <label htmlFor="filter" className="text-sm text-neutral-600">{'Year>'} </label>
                <input
                    onChange={e => changeForm("yearGreater", e.target.value)}
                    className="p-2 border rounded"
                    placeholder="Year >"
                    type="number"
                />
                <label htmlFor="filter" className="text-sm text-neutral-600">{'Year<'}</label>
                <input
                    onChange={e => changeForm("yearLess", e.target.value)}
                    className="p-2 border rounded"
                    placeholder="Year <"
                    type="number"
                />

                <button onClick={search} className='border cursor-pointer rounded p-2 mt-3 bg-[#9b8484] hover:bg-[#7f7575]'>
                    Search
                </button>
            </div>
            <div className="border border-neutral-200 rounded overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-neutral-50">
                        <tr>
                            <th className="text-left p-3 font-medium text-neutral-700">eventid</th>
                            <th className="text-left p-3 font-medium text-neutral-700">iyear</th>
                            <th className="text-left p-3 font-medium text-neutral-700">country</th>
                            <th className="text-left p-3 font-medium text-neutral-700">city</th>
                            <th className="text-left p-3 font-medium text-neutral-700">attacktype</th>
                            <th className="text-left p-3 font-medium text-neutral-700">motive</th>

                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr>
                                <td colSpan={3} className="p-4 text-center text-neutral-500">No complaints found.</td>
                            </tr>
                        ) : (
                            filtered.map((c) => (
                                <tr key={c.eventid} className="border-t border-neutral-100">
                                    <td className="p-3">{c.eventid}</td>
                                    <td className="p-3">{c.iyear}</td>
                                    <td className="p-3">{c.country_txt}</td>
                                    <td className="p-3">{c.city}</td>
                                    <td className="p-3">{c.attacktype1_txt}</td>
                                    <td className="p-3">{c.motive}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}






