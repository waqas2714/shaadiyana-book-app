import { AppError } from '../types/appError';

export async function safeFetch<T>(
  url: string
): Promise<T> {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw {
        message: `Request failed with status ${response.status}`,
        status: response.status,
      } as AppError;
    }

    return await response.json();
  } catch (error: any) {
    if (error.status) {
      throw error;
    }

    throw {
      message:
        'Network error. Please check your internet connection.',
    } as AppError;
  }
}