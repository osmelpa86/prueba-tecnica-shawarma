import type {Data} from "../types.ts";
import {useEffect, useState} from "react";
import * as React from "react";
import {searchData} from "../services/search.ts";
import {toast} from "sonner";
import {useDebounce} from '@uidotdev/usehooks';

const DEBOUNCE_TIME = 5300;

export const Search = ({initialData}: { initialData: Data }) => {
    const [data, setData] = useState<Data>(initialData);
    const [search, setSearch] = useState<string>(() => {
        const searchParams = new URLSearchParams(window.location.search);
        return searchParams.get('q') ?? '';
    });

    const debouncesSearch = useDebounce(search, DEBOUNCE_TIME);

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(event.target.value);
    }

    useEffect(() => {
        const newPathname = debouncesSearch === '' ? window.location.pathname : `?q=${debouncesSearch}`;
        window.history.pushState({}, '', newPathname);
    }, [debouncesSearch]);

    useEffect(() => {
        if (!debouncesSearch) {
            setData(initialData);
            return;
        }
        searchData(debouncesSearch).then(response => {
            const [error, newData] = response;
            if (error) {
                toast.error(error.message);
                return;
            }

            if (newData) setData(newData);
        })
    }, [debouncesSearch, initialData]);

    return (
        <div>
            <h1>Buscar</h1>
            <form>
                <input type="search" placeholder="Buscar información..." onChange={handleSearch} defaultValue={debouncesSearch}/>
            </form>

            <ul>
                {data
                    .filter(Boolean)
                    .map((row, index) => (
                        <li key={row.id ?? index}>
                            <article>
                                {Object.entries(row).map(([key, value]) => (
                                    <p key={`${row.id ?? index}-${key}`}>
                                        <strong>{key}:</strong> {value}</p>
                                ))}
                            </article>
                        </li>
                    ))}
            </ul>

        </div>
    )
}