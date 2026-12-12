import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActiviteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const activite = activites.find((item) => item.id === id);

  const handleRetour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/activites');
    }
  };

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Activité introuvable</Text>
        <Pressable style={styles.button} onPress={handleRetour}>
          <Text style={styles.buttonText}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  const placesRestantes = activite.capacite - activite.inscrits;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>{activite.categorie}</Text>
        <Text style={styles.title}>{activite.titre}</Text>
        <Text style={styles.lieu}>Lieu : {activite.lieu}</Text>
        <Text style={styles.desc}>{activite.description}</Text>

        <View style={styles.infoBox}>
          <Text>Capacité totale : {activite.capacite}</Text>
          <Text>Inscrits : {activite.inscrits}</Text>
          <Text style={styles.bold}>
            Statut :{' '}
            {placesRestantes === 0
              ? 'Complet'
              : `${placesRestantes} places libres`}
          </Text>
        </View>
      </View>

      <Pressable style={styles.button} onPress={handleRetour}>
        <Text style={styles.buttonText}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, gap: 10 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e0e7ff',
    color: '#3730a3',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    textTransform: 'capitalize',
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  lieu: { fontSize: 15, color: '#475569', fontWeight: '500' },
  desc: { fontSize: 15, color: '#334155', lineHeight: 22, marginVertical: 8 },
  infoBox: {
    backgroundColor: '#f1f5f9',
    padding: 12,
    borderRadius: 8,
    gap: 6,
  },
  bold: { fontWeight: 'bold', color: '#0f172a' },
  errorText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#b91c1c',
    textAlign: 'center',
    marginVertical: 30,
  },
  button: {
    backgroundColor: '#1d4ed8',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});