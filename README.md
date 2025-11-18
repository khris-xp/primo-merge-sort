# Primo Merged Sort

A TypeScript implementation of a merge function that combines three sorted arrays into a single sorted array in ascending order.

## Problem Statement

Implement a function with the following interface:

```typescript
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

**Given:**

- `collection_1`: Already sorted from max to min (descending order)
- `collection_2`: Already sorted from min to max (ascending order)
- `collection_3`: Already sorted from min to max (ascending order)

**Returns:**

- A sorted array in ascending order containing all elements from the three input arrays

**Constraint:**

- No built-in sort functions are used in the implementation

## Algorithm

The implementation uses a three-way merge algorithm:

1. Start with appropriate indices for each collection:

   - `collection_1`: Start from the end (smallest value in descending array)
   - `collection_2`: Start from the beginning (smallest value in ascending array)
   - `collection_3`: Start from the beginning (smallest value in ascending array)

2. Compare the current elements from all three collections

3. Select the smallest element and add it to the result array

4. Move the corresponding index forward/backward

5. Repeat until all elements are merged

**Time Complexity:** O(n + m + k) where n, m, k are the lengths of the three collections

**Space Complexity:** O(n + m + k) for the result array

## Project Structure

```
primo-merged-sort/
├── main.ts           # Main implementation file
├── main.test.ts      # Unit tests
├── package.json      # Project dependencies
├── tsconfig.json     # TypeScript configuration
├── jest.config.js    # Jest test configuration
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Prerequisites

- Node.js (v16 or higher recommended)
- npm (comes with Node.js)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

This will install:

- TypeScript
- Jest (testing framework)
- ts-jest (TypeScript preprocessor for Jest)
- Type definitions for Jest and Node.js

### 2. Build the Project

```bash
npm run build
```

This compiles TypeScript files to JavaScript in the `dist/` directory.

## Running Tests

### Run all tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

### Run tests with coverage report

```bash
npm run test:coverage
```

## Usage Example

```typescript
import { merge } from './main';

// Example usage
const collection_1 = [5, 3, 1]; // descending
const collection_2 = [2, 4, 6]; // ascending
const collection_3 = [0, 7, 8]; // ascending

const result = merge(collection_1, collection_2, collection_3);
console.log(result); // Output: [0, 1, 2, 3, 4, 5, 6, 7, 8]
```

## Test Cases

The implementation includes comprehensive unit tests covering:

1. Basic functionality with three sorted collections
2. Empty arrays (one, two, or all empty)
3. Single element arrays
4. Arrays with duplicate values
5. Negative numbers
6. Arrays of different lengths
7. Large numbers
8. Zero values
9. Verification of ascending order
10. Verification that all elements are included in the result

## Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - For run in prod mode
- `npm run dev` - For run in development mode
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
