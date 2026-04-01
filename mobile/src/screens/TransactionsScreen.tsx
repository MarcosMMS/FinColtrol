import { SafeAreaView, StyleSheet, Text } from 'react-native';
import TransactionList from '../components/TransactionList';
import { transactions } from '../data/transactions';

export default function TransactionsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Transações</Text>
      <TransactionList data={transactions} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    padding: 16,
  },
  title: {
    fontSize: 28,
    color: '#ffffff',
    marginBottom: 20,
    fontWeight: '700',
  },
});
