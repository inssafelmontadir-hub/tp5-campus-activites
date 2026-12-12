import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function InfosScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Faculté des Sciences Appliquées</Text>
      <Text style={styles.subtitle}>Ouarzazate - Université Ibn Zohr</Text>
      <View style={styles.card}>
        <Text style={styles.text}>Module : Développement Mobile (IAIL S5)</Text>
        <Text style={styles.text}>Application : CampusActivités (TP5)</Text>
        <Text style={styles.note}>
          Note : Toutes les données affichées dans cette application sont
          locales et statiques.
        </Text>
      </View>

      <Pressable
        style={styles.testButton}
        onPress={() => router.push('/activites/inconnu' as any)}
      >
        <Text style={styles.testButtonText}>Tester ID inconnu</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { fontSize: 16, color: '#475569', marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, gap: 10 },
  text: { fontSize: 15, color: '#1e293b' },
  note: { fontSize: 14, color: '#64748b', fontStyle: 'italic', marginTop: 8 },
  testButton: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#fee2e2',
    borderRadius: 8,
    alignItems: 'center',
  },
  testButtonText: { color: '#b91c1c', fontWeight: '600' },
});