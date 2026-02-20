import { Book } from '../types/book';

const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

export async function searchBooks(query: string): Promise<Book[]> {
  const response = await fetch(`${BASE_URL}?q=${query}`);

  if (!response.ok) {
    throw new Error('Failed to fetch books');
  }

  const data = await response.json();

  return (
    data.items?.map((item: any) => ({
      id: item.id,
      title: item.volumeInfo.title,
      authors: item.volumeInfo.authors || ['Unknown Author'],
      publishedDate: item.volumeInfo.publishedDate,
      thumbnail: item.volumeInfo.imageLinks?.thumbnail,
    })) || []
  );
}

export async function getBookById(id: string) {
  const response = await fetch(
    `https://www.googleapis.com/books/v1/volumes/${id}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch book details');
  }

  const item = await response.json();

  return {
    id: item.id,
    title: item.volumeInfo.title,
    authors: item.volumeInfo.authors || ['Unknown Author'],
    publishedDate: item.volumeInfo.publishedDate,
    description: item.volumeInfo.description,
    thumbnail: item.volumeInfo.imageLinks?.thumbnail,
    averageRating: item.volumeInfo.averageRating,
    ratingsCount: item.volumeInfo.ratingsCount,
  };
}