import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Missões do Dia</Text>

      <Link href="/estudar" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.text}> Estudar</Text>
        </Pressable>
      </Link>

      <Link href="/treino" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.text}> Treino</Text>
        </Pressable>
      </Link>

      <Link href="/tarefas" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.text}> Tarefas</Text>
        </Pressable>
      </Link>

      <Link href="/recompensas" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.text}> Recompensas</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#C4A484'
  },
  title: {
    fontSize: 26,
    marginBottom: 20
  },
  button: {
    backgroundColor: '#6F4E37',
    padding: 12,
    margin: 6,
    borderRadius: 8,
    width: 220,
    alignItems: 'center'
  },
  text: {
    color: '#fff'
  }
});