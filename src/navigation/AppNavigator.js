
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import DoctorScreen from '../screens/DoctorScreen';
import BookingScreen from '../screens/BookingScreen';
import DoctorReviewsSection from '../screens/DoctorReviewsSection';
import ProfileScreen from '../screens/SideBarScreen';
import CustomDrawer from '../components/CustomDrawer';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Stack Navigator for main app flow
const MainStackNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {backgroundColor: '#28328C'},
        headerTintColor: '#fff',
        headerTitleStyle: {fontWeight: 'bold'},
      }}>
      <Stack.Screen name="Home" component={HomeScreen} options={{title: 'Health Consultation'}} />
      <Stack.Screen name="Search" component={SearchScreen} options={{title: 'Find Doctors'}} />
      <Stack.Screen name="Doctor" component={DoctorScreen} options={{title: 'Doctor Profile'}} />
      <Stack.Screen name="Booking" component={BookingScreen} options={{title: 'Book Appointment'}} />
      <Stack.Screen name="Doctor Reviews" component={DoctorReviewsSection} />
    </Stack.Navigator>
  );
};

// Main App Navigator with Drawer
const AppNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#fff',
          width: 300,
        },
        drawerPosition: 'right',
      }}>
      <Drawer.Screen name="MainStack" component={MainStackNavigator} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
    </Drawer.Navigator>
  );
};

export default AppNavigator;