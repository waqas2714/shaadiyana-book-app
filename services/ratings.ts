import { Rating } from '../types/rating';

export async function fetchBookRatingByISBN(
  isbn: string
): Promise<Rating | null> {
  try {
    const response = await fetch(
      `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch ratings');
    }

    const data = await response.json();
    const bookData = data[`ISBN:${isbn}`];

    if (!bookData || !bookData.rating) return null;

    return {
      average: bookData.rating.average,
      count: bookData.rating.count,
    };
  } catch (error) {
    console.log(error);
    return null;
  }
}