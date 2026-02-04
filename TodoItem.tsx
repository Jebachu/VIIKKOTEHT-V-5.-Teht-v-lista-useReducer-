import { Text, StyleSheet, Pressable } from "react-native";

type TodoItemProps = {
  text: string;
  done: boolean;
  onPress: () => void;
};

export default function TodoItem({
  text,
  done,
  onPress,
}: TodoItemProps) {
  return (
    <Pressable onPress={onPress}>
      <Text style={[styles.text, done && styles.done]}>
        {text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    padding: 8,
  },
  done: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});
