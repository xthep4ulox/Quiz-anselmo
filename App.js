import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

const perguntas = [
  {
    texto: '1. Qual é a capital do Brasil?',
    a: 'Rio de Janeiro',
    b: 'São Paulo',
    c: 'Brasília',
    d: 'Salvador',
    correta: 'c',
  },
  {
    texto: '2. Quanto é 5 + 7?',
    a: '10',
    b: '12',
    c: '13',
    d: '15',
    correta: 'b',
  },
  {
    texto: '3. Qual planeta é conhecido como Planeta Vermelho?',
    a: 'Vênus',
    b: 'Júpiter',
    c: 'Saturno',
    d: 'Marte',
    correta: 'd',
  },
  {
    texto: '4. Quantos dias tem um ano comum?',
    a: '365',
    b: '360',
    c: '366',
    d: '350',
    correta: 'a',
  },
  {
    texto: '5. Qual é o maior oceano do mundo?',
    a: 'Atlântico',
    b: 'Índico',
    c: 'Pacífico',
    d: 'Ártico',
    correta: 'c',
  },
  {
    texto: '6. Quantas cores tem o arco-íris?',
    a: '5',
    b: '7',
    c: '8',
    d: '6',
    correta: 'b',
  },
  {
    texto: '7. Qual animal é conhecido como o rei da selva?',
    a: 'Tigre',
    b: 'Elefante',
    c: 'Urso',
    d: 'Leão',
    correta: 'd',
  },
  {
    texto: '8. Quanto é 9 x 3?',
    a: '27',
    b: '24',
    c: '21',
    d: '30',
    correta: 'a',
  },
  {
    texto: '9. Qual idioma é falado no Brasil?',
    a: 'Espanhol',
    b: 'Inglês',
    c: 'Português',
    d: 'Francês',
    correta: 'c',
  },
  {
    texto: '10. Qual é o satélite natural da Terra?',
    a: 'Sol',
    b: 'Lua',
    c: 'Marte',
    d: 'Estrela Polar',
    correta: 'b',
  },
];

export default function App() {
  const [indice, setIndice] = useState(0);
  const [pontos, setPontos] = useState(0);
  const [mensagem, setMensagem] = useState('');
  const [terminou, setTerminou] = useState(false);

  function responder(letra) {
    if (mensagem !== '') {
      return;
    }

    if (letra === perguntas[indice].correta) {
      setPontos(pontos + 1);
      setMensagem('Acertou!');
    } else {
      setMensagem('Errou!');
    }
  }

  function proximaPergunta() {
    setMensagem('');

    if (indice + 1 < perguntas.length) {
      setIndice(indice + 1);
    } else {
      setTerminou(true);
    }
  }

  function reiniciar() {
    setIndice(0);
    setPontos(0);
    setMensagem('');
    setTerminou(false);
  }

  if (terminou) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Fim do Quiz!</Text>
        <Text style={styles.resultado}>
          Você acertou {pontos} de {perguntas.length} perguntas.
        </Text>

        <TouchableOpacity style={styles.botaoReiniciar} onPress={reiniciar}>
          <Text style={styles.textoBotao}>Jogar de novo</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const perguntaAtual = perguntas[indice];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Quiz</Text>
      <Text style={styles.contador}>
        Pergunta {indice + 1} de {perguntas.length}
      </Text>

      <Text style={styles.pergunta}>{perguntaAtual.texto}</Text>

      <TouchableOpacity style={styles.botao} onPress={() => responder('a')}>
        <Text style={styles.textoBotao}>A) {perguntaAtual.a}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => responder('b')}>
        <Text style={styles.textoBotao}>B) {perguntaAtual.b}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => responder('c')}>
        <Text style={styles.textoBotao}>C) {perguntaAtual.c}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => responder('d')}>
        <Text style={styles.textoBotao}>D) {perguntaAtual.d}</Text>
      </TouchableOpacity>

      {mensagem !== '' && (
        <View style={styles.areaMensagem}>
          <Text
            style={
              mensagem === 'Acertou!' ? styles.textoAcertou : styles.textoErrou
            }
          >
            {mensagem}
          </Text>

          <TouchableOpacity
            style={styles.botaoProxima}
            onPress={proximaPergunta}
          >
            <Text style={styles.textoBotao}>
              {indice + 1 < perguntas.length
                ? 'Próxima pergunta'
                : 'Ver resultado'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  contador: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
  },
  pergunta: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
  },
  botaoReiniciar: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultado: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 10,
  },
  areaMensagem: {
    marginTop: 15,
    alignItems: 'center',
  },
  textoAcertou: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 10,
  },
  textoErrou: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 10,
  },
  botaoProxima: {
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 8,
    width: '100%',
  },
});