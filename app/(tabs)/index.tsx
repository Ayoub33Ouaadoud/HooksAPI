import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  ActivityIndicator, 
  StyleSheet, 
  SafeAreaView 
} from 'react-native';

// 1. Définition de l'interface pour les données de l'API 
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export default function TasksScreen() {
  // 2. Gestion de l'état avec useState 
  const [tasks, setTasks] = useState<Todo[]>([]); // État pour stocker la liste [cite: 107, 326]
  const [loading, setLoading] = useState<boolean>(true); // État de chargement [cite: 108, 326]
  const [error, setError] = useState<string | null>(null); // Gestion des erreurs [cite: 108]

  // 3. Chargement des données avec useEffect [cite: 137, 326]
  useEffect(() => {
    fetchTasks();
  }, []); // Tableau de dépendances vide pour exécution unique au montage [cite: 53, 328]

  // 4. Appel de l'API avec fetch [cite: 109, 329]
  const fetchTasks = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos'); // [cite: 330]
      
      if (!response.ok) {
        throw new Error("Erreur réseau"); // [cite: 151, 241]
      }

      const data: Todo[] = await response.json(); // Conversion en JSON [cite: 117, 330]
      setTasks(data); // Mise à jour du state [cite: 153, 329]
    } catch (err) {
      setError("Impossible de charger les tâches"); // [cite: 155]
    } finally {
      setLoading(false); // Arrêt de l'indicateur de chargement [cite: 157, 186]
    }
  };

  // 5. Rendu d'un élément de la liste [cite: 169, 195, 333]
  const renderItem = ({ item }: { item: Todo }) => (
    <View style={styles.taskItem}>
      <Text style={styles.taskTitle}>{item.title}</Text>
      <Text style={item.completed ? styles.completed : styles.pending}>
        {item.completed ? "✓ Terminée" : "○ Non terminée"}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 6. Structure minimale attendue [cite: 333] */}
      <Text style={styles.header}>Liste des tâches</Text>

      {/* Rendu conditionnel : Indicateur de chargement ou Erreur [cite: 188, 190] */}
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
      
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Affichage avec FlatList [cite: 166, 192, 332] */}
      {!loading && !error && (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()} // Clé unique 
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    padding: 20,
    textAlign: 'center',
    color: '#333',
  },
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  taskItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    // Ombre pour iOS et Android
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  taskTitle: {
    fontSize: 16,
    color: '#2d3436',
    marginBottom: 5,
  },
  completed: {
    color: '#2ecc71',
    fontWeight: 'bold',
  },
  pending: {
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  errorContainer: {
    padding: 20,
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
});