import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CarteActivite from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function ActivitesScreen() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  // نسخة مفلترة بلا ما نقيسو الجدول الأصلي
  const listeFiltree = activites.filter((item) => {
    const matchCategorie = categorie
      ? item.categorie.toLowerCase() === categorie.toLowerCase()
      : true;

    const matchDispo =
      disponibles === '1' ? item.capacite - item.inscrits > 0 : true;

    return matchCategorie && matchDispo;
  });

  return (
    <View style={styles.container}>
      {(categorie || disponibles) && (
        <Text style={styles.filterInfo}>
          Filtres actifs : {categorie ? `Catégorie = ${categorie} ` : ''}
          {disponibles === '1' ? '| Disponibles uniquement' : ''}
        </Text>
      )}

      <FlatList
        data={listeFiltree}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteActivite activite={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activité ne correspond à ces critères.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  filterInfo: {
    marginBottom: 12,
    padding: 8,
    backgroundColor: '#e0f2fe',
    color: '#0369a1',
    borderRadius: 8,
    fontSize: 13,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#64748b',
  },
});