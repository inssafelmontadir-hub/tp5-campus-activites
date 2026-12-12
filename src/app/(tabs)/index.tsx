import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function AccueilScreen() {
  const router = useRouter();

  // حساب الإحصائيات ديناميكياً
  const totalActivites = activites.length;
  const completes = activites.filter(
    (a) => a.capacite - a.inscrits === 0
  ).length;
  const disponibles = activites.filter(
    (a) => a.capacite - a.inscrits > 0
  ).length;
  const totalPlacesRestantes = activites.reduce(
    (acc, a) => acc + (a.capacite - a.inscrits),
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>
      <Text style={styles.subtitle}>Programme du campus - FSA Ouarzazate</Text>

      <View style={styles.statsBox}>
        <Text style={styles.statText}>Total activités : {totalActivites}</Text>
        <Text style={styles.statText}>Activités complètes : {completes}</Text>
        <Text style={styles.statText}>Avec places libres : {disponibles}</Text>
        <Text style={styles.statText}>
          Places restantes au total : {totalPlacesRestantes}
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/activites')}
      >
        <Text style={styles.buttonText}>Toutes les activités</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.buttonSecondary]}
        onPress={() => router.push('/activites?categorie=atelier&disponibles=1')}
      >
        <Text style={styles.buttonText}>Ateliers disponibles</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { fontSize: 14, color: '#64748b', marginBottom: 20 },
  statsBox: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    gap: 8,
  },
  statText: { fontSize: 16, color: '#1e293b' },
  button: {
    backgroundColor: '#1d4ed8',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonSecondary: { backgroundColor: '#0f766e' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});