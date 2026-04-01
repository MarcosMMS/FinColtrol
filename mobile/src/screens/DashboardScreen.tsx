import { useMemo } from 'react';
import { SafeAreaView, View, Text, StyleSheet, Button } from 'react-native';
import { transactions } from '../data/transactions';

type Props = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

export default function DashboardScreen({ navigation }: Props) {
  const income = useMemo(
    () =>
      transactions
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + item.amount, 0),
    [],
  );

  const expense = useMemo(
    () =>
      transactions
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + item.amount, 0),
    [],
  );

  const balance = income - expense;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Saldo disponível</Text>
        <Text style={styles.balance}>R$ {balance.toFixed(2)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Receitas</Text>
          <Text style={styles.income}>R$ {income.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Despesas</Text>
          <Text style={styles.expense}>R$ {expense.toFixed(2)}</Text>
        </View>
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Ver transações" onPress={() => navigation.navigate('Transactions')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#111827',
  },
  title: {
    fontSize: 28,
    color: '#ffffff',
    marginBottom: 24,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#1f2937',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  label: {
    color: '#9ca3af',
    marginBottom: 8,
  },
  balance: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: '#1f2937',
    padding: 18,
    borderRadius: 16,
  },
  summaryLabel: {
    color: '#9ca3af',
    marginBottom: 8,
  },
  income: {
    color: '#22c55e',
    fontSize: 20,
    fontWeight: '700',
  },
  expense: {
    color: '#ef4444',
    fontSize: 20,
    fontWeight: '700',
  },
  buttonWrapper: {
    marginTop: 24,
  },
});
