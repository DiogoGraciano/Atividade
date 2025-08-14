import { View, TextInput, StyleSheet, Text  } from "react-native";
import { useTaskContext } from "../contexts/TaskContext";


export default function TaskDetail(id) {
  const tasksContext = useTaskContext();
  const task = tasksContext.getTask(id);
  console.log(task);

  return (
    <View style={styles.taskInputContainer}>
      <TextInput
        style={styles.taskInput}
        value={task.description}
        readOnly={true}
      />
      <TextInput
        style={styles.taskInput}
        value={task.createAt}
        readOnly={true}
      />
      <TextInput
        style={styles.taskInput}
        value={task.finishedAt}
        readOnly={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  taskInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  taskInput: {
    borderWidth: 1,
    borderColor: "red",
    width: "60%",
    marginEnd: 8,
    padding: 8,
    borderRadius: 10,
  },
})