import Papa from 'papaparse';
import type { RawProductboardRow } from '../types/prioritization';

export function parseCsvFile(file: File): Promise<RawProductboardRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<RawProductboardRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (result.errors.length) reject(new Error(result.errors[0].message));
        else resolve(result.data);
      },
      error: (error) => reject(error),
    });
  });
}

export async function parseCsvText(text: string): Promise<RawProductboardRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<RawProductboardRow>(text, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (result.errors.length) reject(new Error(result.errors[0].message));
        else resolve(result.data);
      },
      error: (error: Error) => reject(error),
    });
  });
}
