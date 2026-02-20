import { Rating } from '../types/rating';
import { safeFetch } from './api';

export async function fetchOpenLibraryRatingByISBN(
  isbn: string
): Promise<Rating | null> {
  try {
    const data = await safeFetch<any>(
      `https://openlibrary.org/search.json?isbn=${isbn}`
    );

    if (!data.docs || data.docs.length === 0) return null;

    const book = data.docs[0];

    if (!book.ratings_average || !book.ratings_count) return null;

    return {
      average: book.ratings_average,
      count: book.ratings_count,
      source: 'openlibrary',
    };
  } catch {
    return null;
  }
}

export async function resolveBookRating(
  googleRating?: number,
  googleCount?: number,
  isbn?: string
): Promise<Rating | null> {
  if (googleRating && googleCount && googleCount > 0) {
    return {
      average: googleRating,
      count: googleCount,
      source: 'google',
    };
  }

  if (isbn) {
    return await fetchOpenLibraryRatingByISBN(isbn);
  }

  return null;
}