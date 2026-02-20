import { renderHook, act } from '@testing-library/react-native';
import { useDebounce } from '../useDebounce';

jest.useFakeTimers();

describe('useDebounce', () => {
  it('delays updating value', () => {
    const { result, rerender } = renderHook<
      string,
      { value: string }
    >(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: 'a' } }
    );

    rerender({ value: 'abc' });

    expect(result.current).toBe('a');

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current).toBe('abc');
  });
});