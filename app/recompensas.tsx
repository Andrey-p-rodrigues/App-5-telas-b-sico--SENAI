import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';

export default function Recompensas() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recompensas</Text>

      <Image
        source={{ uri: 'https://picsum.photos/303' }}
        style={styles.image}
      />

      <Text style={styles.text}>
        {"- Assistir série\n- Jogar videogame\n- Sair com amigos"}
      </Text>

      <Link href="/" asChild>
        <Pressable style={styles.button}>
          <Text>Voltar</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{  backgroundColor: '#C4A484',flex:1, alignItems:'center', justifyContent:'center', padding:20 },
  title:{ fontSize:22, marginBottom:10 },
  text:{ textAlign:'center', marginVertical:10 },
  image:{ width:250, height:150, borderRadius:10 },
  button:{ marginTop:15, padding:10, backgroundColor:'#ccc', borderRadius:8 }
});