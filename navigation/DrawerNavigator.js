import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';
import { Alert, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import TodoList from '../screens/TodoList';
import SalaryCalculatorScreen from '../screens/SalaryCalculatorScreen';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            props.navigation.closeDrawer();
          },
        },
      ]
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <View style={{ borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingBottom: 20 }}>
        <DrawerItem
          label="Log Out"
          onPress={handleLogout}
          icon={({ size }) => (
            <Ionicons name="log-out-outline" size={size} color="#dc2626" />
          )}
          labelStyle={{ color: '#dc2626', fontWeight: '700' }}
        />
      </View>
    </View>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />}>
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
