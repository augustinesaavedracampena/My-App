import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import TodoList from '../screens/TodoList';
import SalaryCalculatorScreen from '../screens/SalaryCalculatorScreen';


const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
      <Tab.Screen name="To-Do List" component={TodoList}/>
      <Tab.Screen name = "Salary Calculator" component={SalaryCalculatorScreen}/>
    </Tab.Navigator>
  );
}
