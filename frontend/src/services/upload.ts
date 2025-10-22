import type {ApiUploadResponse, Data} from "../types.ts";
import {API_HOST} from "../config.ts";

export const uploadFile = async (file: File): Promise<[Error | null, Data?]> => {
    const formData = new FormData();
    formData.append('file', file);
    try {
        const res = await fetch(`${API_HOST}/api/files`, {
            method: 'POST',
            body: formData,
        });
        if (!res.ok) return [new Error(`Error uploading file ${res.statusText}`)];
        const json = await res.json() as ApiUploadResponse;
        return [null, json.data];
    } catch (error) {
        if (error instanceof Error) return [error];
    }

    return [new Error('Unknown error')];
}