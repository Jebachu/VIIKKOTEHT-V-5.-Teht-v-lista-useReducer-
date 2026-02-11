import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';
import { useState } from "react";
import { useTodos } from "./hooks/useTodos";
import TodoItem from "./components/TodoItem";

export default function App() {
  const [task, setTask] = useState("");
  const { todos, addTask, toggleDone } = useTodos();

  const handleAdd = () => {
    addTask(task);
    setTask("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo list</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="enter task"
          value={task}
          onChangeText={setTask}
        />
        <Button title="Save" onPress={handleAdd} />
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem
            text={item.text}
            done={item.done}
            onPress={() => toggleDone(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 8,
    marginRight: 10,
  },
});
