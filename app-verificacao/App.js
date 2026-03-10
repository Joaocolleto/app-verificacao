import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
  const [ano, setAno] = useState("");
  const [idade, setIdade] = useState(null);

  function verificacaoIdade() {
    if (ano.trim() !== "") {
      const anoAtual = new Date().getFullYear();
      const idadeCalculada = anoAtual - parseInt(ano, 10);
      setIdade(idadeCalculada);
    } else {
      console.log("Campo vazio!");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Verificação de Idade</Text>
      <Text style={styles.label}>Digite o seu ano de nascimento:</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={ano}
        onChangeText={setAno}
        placeholder="Ex: 2000"
        placeholderTextColor="#aaa"
      />

      <TouchableOpacity style={styles.button} onPress={verificacaoIdade}>
        <Text style={styles.buttonText}>Verificar</Text>
      </TouchableOpacity>

      {idade !== null && (
        <Text style={[styles.resultado, { color: idade >= 18 ? '#276749' : '#c53030' }]}>
          {idade >= 18 ? ' Liberado! Você tem ' : ' Não liberado! Você tem '}
          {idade} anos
        </Text>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: '#4a5568',
    marginBottom: 10,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cbd5e0',
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#2d3748',
    marginBottom: 16,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#4299e1',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultado: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
});