import { searchBooks } from '../googleBooks';
import * as safeFetchModule from '../api';

describe('searchBooks', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('returns mapped books when API succeeds', async () => {
    jest.spyOn(safeFetchModule, 'safeFetch').mockResolvedValueOnce({
      items: [
        {
          id: '1',
          volumeInfo: {
            title: 'Test Book',
            authors: ['John Doe'],
            publishedDate: '2020',
            imageLinks: { thumbnail: 'http://image.url' },
          },
        },
      ],
    });

    const result = await searchBooks('test');

    expect(result).toEqual([
      {
        id: '1',
        title: 'Test Book',
        authors: ['John Doe'],
        publishedDate: '2020',
        thumbnail: 'http://image.url',
      },
    ]);
  });

  it('returns empty array when no items', async () => {
    jest.spyOn(safeFetchModule, 'safeFetch').mockResolvedValueOnce({
      items: [],
    });

    const result = await searchBooks('empty');

    expect(result).toEqual([]);
  });

  it('throws when safeFetch throws', async () => {
    jest
      .spyOn(safeFetchModule, 'safeFetch')
      .mockRejectedValueOnce(new Error('Network error'));

    await expect(searchBooks('fail')).rejects.toThrow('Network error');
  });
});