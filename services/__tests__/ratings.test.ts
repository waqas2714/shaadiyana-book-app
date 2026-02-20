import { resolveBookRating } from '../ratings';

describe('resolveBookRating', () => {
  it('returns Google rating when available', async () => {
    const result = await resolveBookRating(4.5, 100, '123');

    expect(result).toEqual({
      average: 4.5,
      count: 100,
      source: 'google',
    });
  });

  it('returns null when no rating available', async () => {
    const result = await resolveBookRating(undefined, undefined, undefined);

    expect(result).toBeNull();
  });
});