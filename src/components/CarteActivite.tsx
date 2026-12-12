import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Activite } from '../data/activites'; // تأكد من المسار الصحيح
type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {
  const router = useRouter();
  const placesRestantes = activite.capacite - activite.inscrits;
  const estComplet = placesRestantes <= 0;

  return (
    <Pressable
      style={styles.card}
      onPress={() =>
  router.push({
    pathname: '/activites/[id]',
    params: { id: activite.id },
  })
}
    >
      <View style={styles.header}>
        <Text style={styles.titre} numberOfLines={1}>
          {activite.titre}
        </Text>
        <Text style={styles.categorie}>{activite.categorie}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.statut, estComplet ? styles.complet : styles.dispo]}>
          {estComplet
            ? 'Complet'
            : `${placesRestantes} place${placesRestantes > 1 ? 's' : ''} libre${placesRestantes > 1 ? 's' : ''}`}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  titre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    flex: 1, // باش ما يخرجش النص على البطاقة فالشاشات الصغيرة
  },
  categorie: {
    fontSize: 12,
    backgroundColor: '#e0e7ff',
    color: '#3730a3',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    textTransform: 'capitalize',
  },
  footer: {
    marginTop: 10,
  },
  statut: {
    fontSize: 14,
    fontWeight: '600',
  },
  dispo: {
    color: '#15803d',
  },
  complet: {
    color: '#b91c1c',
  },
});