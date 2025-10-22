import type {ApiSearchResponse, Data} from "../types.ts";
import {API_HOST} from "../config.ts";

export const searchData = async (search: string): Promise<[Error | null, Data?]> => {
    try {
        const res = await fetch(`${API_HOST}/api/users?q=${search}`);
        if (!res.ok) return [new Error(`Error searching data ${res.statusText}`)];
        const json = await res.json() as ApiSearchResponse;
        return [null, json.data];
    } catch (error) {
        if (error instanceof Error) return [error];
    }

    return [new Error('Unknown error')];
}