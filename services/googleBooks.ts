import { Book } from "../types/book";
import { safeFetch } from "./api";

const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export async function searchBooks(query: string): Promise<Book[]> {
  const data = await safeFetch<any>(
    `${BASE_URL}?q=${encodeURIComponent(query)}`,
  );

  if (!data.items || data.items.length === 0) {
    return [];
  }

  return data.items.map((item: any) => ({
    id: item.id,
    title: item.volumeInfo.title,
    authors: item.volumeInfo.authors || ["Unknown Author"],
    publishedDate: item.volumeInfo.publishedDate,
    thumbnail: item.volumeInfo.imageLinks?.thumbnail?.replace(
    'http://',
    'https://'
  )
  }));
}

export async function getBookById(id: string): Promise<Book> {
  const item = await safeFetch<any>(`${BASE_URL}/${id}`);

  const identifiers = item.volumeInfo.industryIdentifiers || [];

  const isbn =
    identifiers.find((id: any) => id.type === "ISBN_13")?.identifier ||
    identifiers.find((id: any) => id.type === "ISBN_10")?.identifier;

  return {
    id: item.id,
    title: item.volumeInfo.title,
    authors: item.volumeInfo.authors || ["Unknown Author"],
    publishedDate: item.volumeInfo.publishedDate,
    description: item.volumeInfo.description,
    thumbnail: item.volumeInfo.imageLinks?.thumbnail?.replace(
    'http://',
    'https://'
  ),
    isbn,
    averageRating: item.volumeInfo.averageRating,
    ratingsCount: item.volumeInfo.ratingsCount,
  };
}
