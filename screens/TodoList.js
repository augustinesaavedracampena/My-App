import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Keyboard,
  SafeAreaView,
} from 'react-native';

export default function TodoList() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const addOrUpdateTask = () => {
    const text = task.trim();
    if (text === '') {
      Alert.alert('Oops', 'Please enter a task.');
      return;
    }

    if (editingId) {
      setTodos((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, text } : item))
      );
      setEditingId(null);
    } else {
      const newTodo = { id: Date.now().toString(), text, done: false };
      setTodos((prev) => [newTodo, ...prev]);
    }

    setTask('');
    Keyboard.dismiss();
  };

  const toggleDone = (id) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const startEdit = (item) => {
    setTask(item.text);
    setEditingId(item.id);
  };

  const cancelEdit = () => {
    setTask('');
    setEditingId(null);
  };

  const deleteTask = (id) => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setTodos((prev) => prev.filter((item) => item.id !== id));
          if (editingId === id) cancelEdit();
        },
      },
    ]);
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((item) => !item.done));
  };

  const remaining = todos.filter((item) => !item.done).length;
  const completed = todos.length - remaining;

  const renderItem = ({ item }) => (
    <View style={[styles.todoItem, item.done && styles.todoItemDone]}>
      <TouchableOpacity
        style={styles.todoLeft}
        onPress={() => toggleDone(item.id)}
        activeOpacity={0.75}
      >
        <View style={[styles.checkbox, item.done && styles.checkboxDone]}>
          {item.done && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <View style={styles.taskContent}>
          <Text style={[styles.todoText, item.done && styles.todoTextDone]}>
            {item.text}
          </Text>
          <Text style={[styles.taskStatus, item.done && styles.taskStatusDone]}>
            {item.done ? 'Completed' : 'In progress'}
          </Text>
        </View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.smallButton, styles.editButton]}
          onPress={() => startEdit(item)}
        >
          <Text style={styles.smallButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.smallButton, styles.deleteButton]}
          onPress={() => deleteTask(item.id)}
        >
          <Text style={styles.smallButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerCard}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.eyebrow}>MY DAILY PLAN</Text>
            <Text style={styles.title}>My To-Do List</Text>
          </View>
          <View style={styles.taskCount}>
            <Text style={styles.taskCountNumber}>{remaining}</Text>
            <Text style={styles.taskCountLabel}>left</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{todos.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{completed}</Text>
            <Text style={styles.statLabel}>Done</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{remaining}</Text>
            <Text style={styles.statLabel}>Remaining</Text>
          </View>
        </View>
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.inputLabel}>{editingId ? 'EDIT TASK' : 'NEW TASK'}</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="What needs to be done?"
            placeholderTextColor="#94a3b8"
            value={task}
            onChangeText={setTask}
            onSubmitEditing={addOrUpdateTask}
            returnKeyType="done"
          />
          <TouchableOpacity
            style={[styles.addButton, editingId && styles.saveButton]}
            onPress={addOrUpdateTask}
            activeOpacity={0.8}
          >
            <Text style={styles.addButtonText}>{editingId ? '✓ Save' : '+ Add'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {editingId && (
        <TouchableOpacity onPress={cancelEdit} style={styles.cancelButton}>
          <Text style={styles.cancelText}>Cancel editing</Text>
        </TouchableOpacity>
      )}

      <View style={styles.summaryRow}>
        <Text style={styles.summaryText}>
          {remaining} of {todos.length} task(s) remaining
        </Text>
        {todos.some((item) => item.done) && (
          <TouchableOpacity onPress={clearCompleted}>
            <Text style={styles.clearText}>Clear completed</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>✓</Text>
            <Text style={styles.emptyTitle}>All clear!</Text>
            <Text style={styles.emptyText}>Add your first task above.</Text>
          </View>
        }
        contentContainerStyle={todos.length === 0 && styles.emptyContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#eef3ff',
  },
  headerCard: {
    backgroundColor: '#3159d8',
    borderRadius: 22,
    padding: 18,
    marginTop: 12,
    marginBottom: 14,
    elevation: 5,
    shadowColor: '#3159d8',
    shadowOpacity: 0.24,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: '#dbe5ff',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
  },
  taskCount: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  taskCountNumber: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },
  taskCountLabel: {
    color: '#dbe5ff',
    fontSize: 11,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 16,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    paddingVertical: 10,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  statLabel: {
    color: '#dbe5ff',
    fontSize: 11,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e7f4',
  },
  inputLabel: {
    color: '#3159d8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 7,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#dfe6ef',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: '#172033',
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: '#3159d8',
    borderRadius: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
    elevation: 3,
  },
  saveButton: {
    backgroundColor: '#16866a',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },
  cancelButton: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  cancelText: {
    color: '#64748b',
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  summaryText: {
    color: '#64748b',
    fontWeight: '600',
  },
  clearText: {
    color: '#e74c3c',
    fontWeight: '800',
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    borderWidth: 1,
    borderColor: '#edf1f7',
  },
  todoItemDone: {
    backgroundColor: '#f8fafc',
  },
  todoLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
  },
  taskContent: {
    flexShrink: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#3159d8',
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    backgroundColor: '#3159d8',
  },
  checkmark: {
    color: '#fff',
    fontWeight: 'bold',
  },
  todoText: {
    fontSize: 16,
    color: '#172033',
    fontWeight: '600',
    flexShrink: 1,
  },
  todoTextDone: {
    textDecorationLine: 'line-through',
    color: '#94a3b8',
    fontWeight: '500',
  },
  taskStatus: {
    color: '#3159d8',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
  },
  taskStatusDone: {
    color: '#16866a',
  },
  actions: {
    flexDirection: 'row',
  },
  smallButton: {
    paddingVertical: 8,
    paddingHorizontal: 11,
    borderRadius: 8,
    marginLeft: 6,
  },
  editButton: {
    backgroundColor: '#fff7df',
    borderWidth: 1,
    borderColor: '#f3d999',
  },
  deleteButton: {
    backgroundColor: '#fff0f0',
    borderWidth: 1,
    borderColor: '#ffcaca',
  },
  smallButtonText: {
    color: '#1e293b',
    fontSize: 13,
    fontWeight: '800',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 50,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#dcfce7',
    color: '#16866a',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 10,
  },
  emptyTitle: {
    color: '#172033',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 16,
  },
});
