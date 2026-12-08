import { StyleSheet, Text, View } from 'react-native';

export default function TodayScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Сегодня</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Война и мир</Text>
        <Text style={styles.text}>Главы сегодня: 0 из 2</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Улица</Text>
        <Text style={styles.text}>Сегодня еще не выходил</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 24, gap: 12, backgroundColor: '#F5F5F0' },
  title: { fontSize: 32, fontWeight: '700', marginBottom: 16 },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 16 },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  text: { fontSize: 16 },
});