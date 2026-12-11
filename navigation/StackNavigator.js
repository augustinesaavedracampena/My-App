import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import TodoList from '../screens/TodoList';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator initialRouteName='Home'>
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
        name="To-Do List"
        component={TodoList}
        options={{ title: 'To-Do List' }}
      />
    </Stack.Navigator>
  );
}
