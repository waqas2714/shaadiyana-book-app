import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';

import { searchBooks } from '../services/googleBooks';
import { Book } from '../types/book';
import { useDebounce } from '../hooks/useDebounce';
import SearchResultItem from '../components/SearchResultItem';

export default function SearchScreen() {
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery.length < 3) {
      setResults([]);
      setError(null);
      return;
    }

    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError(null);

        const books = await searchBooks(debouncedQuery);

        if (books.length === 0) {
          setResults([]);
        } else {
          setResults(books);
        }
      } catch (err: any) {
        setError(
          err.message ||
            'Something went wrong while searching. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [debouncedQuery]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.title}>Search Book</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.icon} />
        <TextInput
          placeholder="Book title or author"
          placeholderTextColor="#999"
          style={styles.input}
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {loading && <ActivityIndicator style={{ marginTop: 20 }} />}

      {error && <Text style={styles.error}>{error}</Text>}

      {!loading &&
        !error &&
        results.length === 0 &&
        debouncedQuery.length >= 3 && (
          <Text style={styles.emptyText}>
            No books found. Try a different search.
          </Text>
        )}

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => <SearchResultItem book={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAEAEA',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  error: {
    marginTop: 20,
    color: 'red',
    textAlign: 'center',
  },
  emptyText: {
    marginTop: 20,
    textAlign: 'center',
    color: '#777',
  },
});