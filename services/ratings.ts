import { Rating } from '../types/rating';

export async function fetchOpenLibraryRatingByISBN(
  isbn: string
): Promise<Rating | null> {
  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?isbn=${isbn}`
    );
    
    
    if (!response.ok) return null;
    
    const data = await response.json();
    if (!data.docs || data.docs.length === 0) return null;

    const book = data.docs[0];

    if (!book.ratings_average || !book.ratings_count) return null;

    return {
      average: book.ratings_average,
      count: book.ratings_count,
      source: 'openlibrary',
    };
  } catch (error) {
    return null;
  }
}

export async function resolveBookRating(
  googleRating?: number,
  googleCount?: number,
  isbn?: string
): Promise<Rating | null> {
  // Use Google rating if strong enough
  if (googleRating && googleCount && googleCount > 0) {
    return {
      average: googleRating,
      count: googleCount,
      source: 'google',
    };
  }
  
  // Fallback to Open Library
  if (isbn) {
    const openLibraryRating = await fetchOpenLibraryRatingByISBN(isbn);
    if (openLibraryRating) {
      return openLibraryRating;
    }
  }

  return null;
}