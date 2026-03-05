import { useEffect, useState } from "react";

export function useSearch<T>(
    items: T[],
    predicate: (item: T, q:string) => boolean
){
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<T[]>(items);

    useEffect(() => {
        const q = query.trim().toLocaleLowerCase();
        setResults( q ? items.filter((it) => predicate(it, q)) : items);   
    }, [items, query, predicate]);

    return { query, setQuery, results};
}
