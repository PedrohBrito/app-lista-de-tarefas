import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [novaTarefa, setNovaTarefa] = useState('');

  const [listaTarefas, setListaTarefas] = useState([]);

  const adicionarTarefa = ()  => {
    if(novaTarefa.trim() == '') return;

    const tarefaObjeto = {
      id: String(Date.Now()),
      texto: novaTarefa
    };

    setListaTarefas([...listaTarefas, tarefaObjeto]);

    setNovaTarefa('');
  }

  const removerTarefa = (idParaRemover) => {

    const listaFiltrada = listaTarefas.filter(item => item.id !== idParaRemover);
    setListaTarefas(listaFiltrada);

  };

  return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Minhas Tarefas</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="O que vamos fazer hoje?"
            value={novaTarefa}
            onChangeText={setNovaTarefa}
          />
          <TouchableOpacity
            style={styles.botaoAdicionar}
            onPress={adicionarTarefa}
          >
            <Text style={styles.textoBotaoAdicionar}>+</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={listaTarefas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemLista}>
              <Text style={styles.textoItem}>{item.texto}</Text>
              <TouchableOpacity
                style={styles.botaoRemover}
                onPress={() => removerTarefa(item.id)}
              >
                <Text style={styles.textoBotaoRemover}>x</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={() => (
            <Text style={styles.textoVazio}>
              Nenhuma tarefa por aqui. Você está livre!😂
            </Text>
          )}
        />
      </View>
  );
};