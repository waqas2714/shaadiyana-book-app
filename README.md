#  Book Explorer App

A React Native (Expo) application that allows users to search for books, view detailed information, and see ratings aggregated from multiple sources.

Built as part of a frontend case study to demonstrate:
- Clean architecture
- API integration
- Error handling
- Modular structure
- Unit testing
- Android compatibility

---

##  Tech Stack

- **Framework:** React Native (Expo SDK 54)
- **Language:** TypeScript
- **Routing:** Expo Router (file-based routing)
- **APIs:** Google Books API, Open Library API
- **Testing:** Jest + React Native Testing Library

---

##  Architecture Overview

The app follows a clean separation of concerns:

- `app/`  Screens (UI layer)
- `components/`  Reusable UI components
- `hooks/`  Custom hooks (e.g., debounce)
- `services/`  API logic and data transformation
- `types/`  Shared TypeScript types

### Layer Responsibilities

| Layer        | Responsibility |
|--------------|----------------|
| **Screens** | UI + state management |
| **Components** | Reusable presentation logic |
| **Services** | API calls + data mapping |
| **Hooks** | Reusable logic (e.g., debounce) |
| **Types** | Strong typing across the app |

---

##  Features

### 1️ Book Search

- Debounced search input (500ms delay).
- Prevents API spamming.
- Displays search results in a performant `FlatList`.

**API Used:** Google Books API  
`https://www.googleapis.com/books/v1/volumes?q={query}`

### 2️ Book Details

Displays:
- Book cover
- Title
- Authors
- Published year
- Description
- Ratings
- "Book Read" action button

**API Used:** Google Books Details Endpoint  
`https://www.googleapis.com/books/v1/volumes/{id}`

---

##  Ratings Logic (Multi-Source Strategy)

The app uses a fallback strategy for ratings to ensure the user always sees the best available data.

### Primary Source
**Google Books:**
- `averageRating`
- `ratingsCount`

### Fallback Source
**Open Library:** `https://openlibrary.org/search.json?isbn={isbn}`

### Resolution Strategy

1. Use Google rating if available and valid.
2. Otherwise, fallback to Open Library.
3. If neither is available → show no rating.

*Handled in:* `services/ratings.ts`

---

##  Error Handling Strategy

A centralized `safeFetch` utility is used for all network requests.

### `safeFetch` Responsibilities:
- Checks `response.ok`.
- Throws structured `AppError`.
- Differentiates between network errors and HTTP status errors.
- Provides user-friendly error messages.

**Example:**
```typescript
throw {
  message: 'Network error. Please check your internet connection.',
} as AppError;
```
Screens catch these errors and display meaningful messages instead of crashing.

---

##  Performance Optimization

### Debounced Search
Implemented using: `hooks/useDebounce.ts`

**Prevents:**
- Excessive API calls
- UI lag
- Rate limiting issues

---

##  Testing Strategy

Unit tests were written for critical logic.

### Tested Modules
- `useDebounce` hook
- `resolveBookRating` logic
- `searchBooks` service
- `SearchResultItem` rendering
