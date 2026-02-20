import { View, Text, StyleSheet } from 'react-native';
import { Book } from '../types/book';
import { useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';

interface Props {
  book: Book;
}

export default function SearchResultItem({ book }: Props) {
  const router = useRouter();
  
  return (
    <TouchableOpacity onPress={() => router.push(`/book/${book.id}`)} style={styles.container}>
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>
        by {book.authors.join(', ')}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00A86B',
  },
  author: {
    fontSize: 14,
    color: '#777',
    marginTop: 2,
  },
});