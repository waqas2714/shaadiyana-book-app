import { render } from '@testing-library/react-native';
import SearchResultItem from '../SearchResultItem';

const mockBook = {
  id: '1',
  title: 'Atomic Habits',
  authors: ['James Clear'],
  publishedDate: '2018',
  thumbnail: 'http://image.url',
};

describe('SearchResultItem', () => {
  it('renders title and author', () => {
    const { getByText } = render(
      <SearchResultItem book={mockBook as any} />
    );

    expect(getByText('Atomic Habits')).toBeTruthy();
    expect(getByText('by James Clear')).toBeTruthy();
  });

  it('renders fallback author if missing', () => {
    const { getByText } = render(
      <SearchResultItem
        book={{ ...mockBook, authors: ['Unknown Author'] } as any}
      />
    );

    expect(getByText('by Unknown Author')).toBeTruthy();
  });
});