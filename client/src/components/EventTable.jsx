import { useEffect, useState } from 'react';


export default function EventTable({ events }) {
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [filters, setFilters] = useState({
        text: "",
        yearGreater: "",
        yearLess: ""
    });
    function changeForm(key, value) {
        setFilters(function (prev) {
            return {
                ...prev,
                [key]: value
            };
        });
    }
    function getRandom(arr) {
        let list = [...arr];
        list.sort(function () {
            return Math.random() - 0.5;
        });
        return list.slice(0, 50);
    }
    useEffect( ()=> {
        let listRandom = getRandom(events);
        setFilteredEvents(listRandom);

    }, [events]);
    function search(evebt) {
        evebt.preventDefault();
        let result = events.filter(function (event) {
            let textMatch = false;
            if (filters.text === "") {
                textMatch = true;
            } else {
                if (event.country_txt) {
                    if (event.country_txt.includes(filters.text.toLowerCase())) {
                        textMatch = true;
                    }
                }
                if (event.city) {
                    if (event.city.includes(filters.text.toLowerCase())) {
                        textMatch = true;
                    }
                }
            }
            let greaterMatch = true;
            if (filters.yearGreater !== "") {
                if (event.iyear > Number(filters.yearGreater)) {
                    greaterMatch = true;
                } else {
                    greaterMatch = false;
                }
            }
            let lessMatch = true;
            if (filters.yearLess !== "") {
                if (event.iyear < Number(filters.yearLess)) {
                    lessMatch = true;
                } else {
                    lessMatch = false;
                }
            }
            if (textMatch && greaterMatch && lessMatch) {
                return true;
            } else {
                return false;
            }
        });

        setFilteredEvents(result);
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
                        {filteredEvents.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="p-4 text-center text-neutral-500">No complaints found.</td>
                            </tr>
                        ) : (
                        filteredEvents.map((event) => (
                                <tr key={event.eventid} className="border-t border-neutral-100">
                                    <td className="p-3">{event.eventid}</td>
                                    <td className="p-3">{event.iyear}</td>
                                    <td className="p-3">{event.country_txt}</td>
                                    <td className="p-3">{event.city}</td>
                                    <td className="p-3">{event.attacktype1_txt}</td>
                                    <td className="p-3">{event.motive}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}





