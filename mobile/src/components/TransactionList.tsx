import { FlatList, View, Text, StyleSheet } from 'react-native';
import { Transaction } from '../data/transactions';

type Props = {
  data: Transaction[];
};

export default function TransactionList({ data }: Props) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={[styles.item, item.type === 'income' ? styles.income : styles.expense]}>
          <View>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.meta}>{item.category} • {item.date}</Text>
          </View>
          <Text style={styles.amount}>{item.type === 'income' ? '+' : '-'}R$ {item.amount.toFixed(2)}</Text>
        </View>
      )}
      ListEmptyComponent={<Text style={styles.empty}>Nenhuma transação encontrada.</Text>}
      contentContainerStyle={data.length === 0 ? styles.emptyContainer : undefined}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: '#1f2937',
  },
  description: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    color: '#9ca3af',
    marginTop: 4,
  },
  amount: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  income: {
    borderLeftWidth: 4,
    borderLeftColor: '#22c55e',
  },
  expense: {
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 24,
  },
});
