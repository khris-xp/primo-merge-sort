import { merge } from './main';

describe('merge function', () => {
  test('merges three sorted collections correctly', () => {
    const collection_1 = [5, 3, 1]; // descending
    const collection_2 = [2, 4, 6]; // ascending
    const collection_3 = [0, 7, 8]; // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });

  test('handles empty arrays', () => {
    const collection_1: number[] = [];
    const collection_2 = [1, 2, 3];
    const collection_3 = [4, 5, 6];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('handles all empty arrays', () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [];
    const collection_3: number[] = [];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([]);
  });

  test('handles single element arrays', () => {
    const collection_1 = [5];
    const collection_2 = [3];
    const collection_3 = [7];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([3, 5, 7]);
  });

  test('handles arrays with duplicate values', () => {
    const collection_1 = [5, 5, 3, 1]; // descending
    const collection_2 = [2, 2, 4]; // ascending
    const collection_3 = [1, 3, 3]; // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 1, 2, 2, 3, 3, 3, 4, 5, 5]);
  });

  test('handles negative numbers', () => {
    const collection_1 = [5, 0, -3]; // descending
    const collection_2 = [-5, -2, 2]; // ascending
    const collection_3 = [-4, 1, 3]; // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([-5, -4, -3, -2, 0, 1, 2, 3, 5]);
  });

  test('handles arrays of different lengths', () => {
    const collection_1 = [10, 8, 6, 4, 2]; // descending
    const collection_2 = [1, 3]; // ascending
    const collection_3 = [5, 7, 9, 11, 13, 15]; // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15]);
  });

  test('handles when collection_2 is empty', () => {
    const collection_1 = [9, 5, 1];
    const collection_2: number[] = [];
    const collection_3 = [2, 4, 6];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 2, 4, 5, 6, 9]);
  });

  test('handles when collection_3 is empty', () => {
    const collection_1 = [8, 4, 2];
    const collection_2 = [1, 3, 5];
    const collection_3: number[] = [];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([1, 2, 3, 4, 5, 8]);
  });

  test('handles large numbers', () => {
    const collection_1 = [1000000, 500000, 100000];
    const collection_2 = [200000, 600000, 900000];
    const collection_3 = [300000, 700000, 1100000];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([100000, 200000, 300000, 500000, 600000, 700000, 900000, 1000000, 1100000]);
  });

  test('handles zero values', () => {
    const collection_1 = [3, 0, -2];
    const collection_2 = [0, 1, 2];
    const collection_3 = [-1, 0, 4];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([-2, -1, 0, 0, 0, 1, 2, 3, 4]);
  });

  test('verifies result is sorted in ascending order', () => {
    const collection_1 = [15, 10, 5];
    const collection_2 = [3, 6, 9];
    const collection_3 = [2, 8, 12];

    const result = merge(collection_1, collection_2, collection_3);

    // Verify each element is less than or equal to the next
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i]).toBeLessThanOrEqual(result[i + 1]);
    }
  });

  test('verifies all elements from input arrays are in result', () => {
    const collection_1 = [9, 7, 5];
    const collection_2 = [2, 4, 6];
    const collection_3 = [1, 3, 8];

    const result = merge(collection_1, collection_2, collection_3);

    // Check length matches
    expect(result.length).toBe(collection_1.length + collection_2.length + collection_3.length);

    // Verify all elements are present
    const allElements = [...collection_1, ...collection_2, ...collection_3];
    expect(result.slice().sort((a, b) => a - b)).toEqual(allElements.sort((a, b) => a - b));
  });
});
