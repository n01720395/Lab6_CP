import React, {useState} from 'react'; 
import { 
  View, 
  Text, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
} from 'react-native'; 
import {useSelector, useDispatch} from 'react-redux'; 
import Icon from 'react-native-vector-icons/MaterialIcons'; 
import {addTodo, toggleTodo, deleteTodo, setFilter} from '../store/todosSlice'; 
 
const TodoListScreen = () => { 
  const dispatch = useDispatch(); 
  const todos = useSelector(state => state.todos.items); 
  const filter = useSelector(state => state.todos.filter); 
  const [newTodoText, setNewTodoText] = useState(''); 
 
  // Filter todos based on current filter 
  const filteredTodos = todos.filter(todo => { 
    if (filter === 'active') return !todo.completed; 
    if (filter === 'completed') return todo.completed; 
    return true; 
  }); 
 
  // Calculate stats 
  const totalTodos = todos.length; 
  const completedTodos = todos.filter(t => t.completed).length; 
  const activeTodos = totalTodos - completedTodos; 
 
  const handleAddTodo = () => { 
    if (newTodoText.trim()) { 
      dispatch(addTodo(newTodoText.trim())); 
      setNewTodoText(''); 
    } 
  }; 
 
  const handleToggleTodo = (id) => { 
    dispatch(toggleTodo(id)); 
  }; 
 
  const handleDeleteTodo = (id) => { 
    Alert.alert( 
      'Delete Todo', 
      'Are you sure?', 
      [ 
        {text: 'Cancel', style: 'cancel'}, 
        {text: 'Delete', onPress: () => dispatch(deleteTodo(id)), style: 'destructive'}, 
      ] 
    ); 
  };
   const renderTodo = ({item}) => ( 
    <View style={styles.todoItem}> 
      <TouchableOpacity onPress={() => handleToggleTodo(item.id)} style={styles.checkbox}> 
        <Icon 
          name={item.completed ? 'check-box' : 'check-box-outline-blank'} 
          size={24} 
 color={item.completed ? '#4CAF50' : '#999'} 
        /> 
      </TouchableOpacity> 
 
      <Text style={[styles.todoText, item.completed && styles.todoTextCompleted]}> 
        {item.text} 
      </Text> 
 
      <TouchableOpacity onPress={() => handleDeleteTodo(item.id)} style={styles.deleteButton}> 
        <Icon name="delete" size={24} color="#f44336" /> 
      </TouchableOpacity> 
    </View> 
  ); 
 
  return ( 
    <View style={styles.container}> 
      {/* Header */} 
      <View style={styles.header}> 
        <Text style={styles.title}>Redux Todo App</Text> 
        <Text style={styles.stats}> 
          {totalTodos} total • {activeTodos} active • {completedTodos} completed 
        </Text> 
      </View> 
 
      {/* Add Todo Input */} 
      <View style={styles.inputContainer}> 
        <TextInput 
          style={styles.input}
  placeholder="Add a new todo…"
  placeholderTextColor="#9FB3C8"
          value={newTodoText} 
          onChangeText={setNewTodoText} 
          onSubmitEditing={handleAddTodo} 
          returnKeyType="done" 
        /> 
        <TouchableOpacity 
          style={[styles.addButton, !newTodoText.trim() && styles.addButtonDisabled]} 
          onPress={handleAddTodo} 
          disabled={!newTodoText.trim()}> 
          <Icon name="add" size={24} color="white" /> 
        </TouchableOpacity> 
      </View> 
 
      {/* Filter Buttons */} 
      <View style={styles.filterContainer}> 
        {['all', 'active', 'completed'].map((filterType) => ( 
          <TouchableOpacity 
            key={filterType} 
            style={[styles.filterButton, filter === filterType && styles.filterButtonActive]} 
            onPress={() => dispatch(setFilter(filterType))}> 
            <Text style={[styles.filterText, filter === filterType && styles.filterTextActive]}> 
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)} 
            </Text> 
          </TouchableOpacity> 
        ))} 
      </View> 
 
      {/* Todo List */} 
      <FlatList 
        data={filteredTodos} 
        renderItem={renderTodo} 
        keyExtractor={(item) => item.id.toString()} 
        style={styles.list} 
        ListEmptyComponent={ 
          <View style={styles.emptyContainer}> 
            <Icon name="check-circle-outline" size={64} color="#ccc" /> 
            <Text style={styles.emptyText}>No todos yet</Text> 
  </View> 
        } 
      /> 
    </View> 
  ); 
}; 
const styles = StyleSheet.create({
  // Base container
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB', // soft neutral background
  },

  // Header
  header: {
    backgroundColor: '#1F2937', // dark slate gray
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    fontFamily: 'Inter', // or 'Poppins'
  },
  stats: {
    fontSize: 14,
    color: '#3B82F6', // blue accent
    textAlign: 'center',
    marginTop: 8,
    fontFamily: 'Inter',
  },

  // Input area
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#111827', // dark text
    fontFamily: 'Inter',
  },
  addButton: {
    backgroundColor: '#3B82F6', // primary blue
    borderRadius: 10,
    padding: 12,
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  addButtonDisabled: {
    opacity: 0.5,
  },

  // Filter buttons
  filterContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  filterButtonActive: {
     backgroundColor: '#4B5563',
  borderColor: '#374151',
  },
  filterText: {
    fontSize: 14,
    color: '#374151',
    fontFamily: 'Inter',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontFamily: 'Inter',
  },

  // Todo list and items
  list: {
    flex: 1,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  checkbox: {
    marginRight: 12,
    padding: 6,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    fontFamily: 'Inter',
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  deleteButton: {
    padding: 8,
  },

  // Empty state
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyText: {
    fontSize: 18,
    color: '#9CA3AF',
    fontFamily: 'Inter',
  },
});

 
export default TodoListScreen;