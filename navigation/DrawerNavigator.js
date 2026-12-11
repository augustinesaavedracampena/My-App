import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import TodoList from '../screens/TodoList';
import SalaryCalculatorScreen from '../screens/SalaryCalculatorScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen
        name="To-Do List"
        component={TodoList}
        options={{ title: 'To-Do List' }}
      />
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
      <Drawer.Screen name = "Salary Calculator" component={SalaryCalculatorScreen}/>
      
    </Drawer.Navigator>
  );
}
