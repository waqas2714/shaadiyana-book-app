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

export async function getBookById(id: string): Promise<Book> {
  const response = await fetch(
    `https://www.googleapis.com/books/v1/volumes/${id}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch book details');
  }

  const item = await response.json();

  console.log("book details data is ", JSON.stringify(item));


  const identifiers = item.volumeInfo.industryIdentifiers || [];

  const isbn =
    identifiers.find((id: any) => id.type === 'ISBN_13')?.identifier ||
    identifiers.find((id: any) => id.type === 'ISBN_10')?.identifier;

  return {
    id: item.id,
    title: item.volumeInfo.title,
    authors: item.volumeInfo.authors || ['Unknown Author'],
    publishedDate: item.volumeInfo.publishedDate,
    description: item.volumeInfo.description,
    thumbnail: item.volumeInfo.imageLinks?.thumbnail,
    isbn,
    averageRating: item.volumeInfo.averageRating,
    ratingsCount: item.volumeInfo.ratingsCount,
  };
}