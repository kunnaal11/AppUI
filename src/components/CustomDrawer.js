import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {
  Calendar,
  UserCheck,
  FileText,
  Video,
  ShoppingBag,
  CreditCard,
  BellRing,
  LifeBuoy,
  BookOpen,
  Star,
  Settings as SettingsIcon
} from 'lucide-react-native';

// Icon wrapper component for consistent styling
const ConsistentIcon = ({ IconComponent, backgroundColor = '#4A90E2' }) => (
  <View style={[styles.iconContainer, { backgroundColor }]}>
    <IconComponent size={20} color="#FFFFFF" />
  </View>
);

const CustomDrawer = (props) => {
  const navigateToScreen = (screenName, params) => {
    props.navigation.navigate(screenName, params);
    props.navigation.closeDrawer();
  };

  const menuItems = [
    {
      id: 1,
      title: 'Appointments',
      icon: Calendar,
      backgroundColor: '#4A90E2',
      screen: 'Profile',
      params: { section: 'appointments' }
    },
    {
      id: 2,
      title: 'My Doctors',
      icon: UserCheck,
      backgroundColor: '#4A90E2',
      screen: 'Profile',
      params: { section: 'doctors' }
    },
    {
      id: 3,
      title: 'Medical Records',
      icon: FileText,
      backgroundColor: '#4A90E2',
      screen: 'Profile',
      params: { section: 'records' }
    },
    {
      id: 4,
      title: 'Consultations',
      icon: Video,
      backgroundColor: '#4A90E2',
      screen: 'Profile',
      params: { section: 'consultations' }
    },
    {
      id: 5,
      title: 'Orders',
      icon: ShoppingBag,
      backgroundColor: '#4A90E2',
      screen: 'Profile',
      params: { section: 'orders' }
    },
    {
      id: 6,
      title: 'Payments',
      icon: CreditCard,
      backgroundColor: '#4A90E2',
      screen: 'Profile',
      params: { section: 'payments' }
    },
    {
      id: 7,
      title: 'Reminders',
      icon: BellRing,
      backgroundColor: '#4A90E2',
      screen: 'Profile',
      params: { section: 'reminders' }
    },
    {
      id: 8,
      title: 'Help Center',
      icon: LifeBuoy,
      backgroundColor: '#bdbdbdff',
      screen: 'Profile',
      params: { section: 'helpCenter' }
    },
    {
      id: 9,
      title: 'Read About Health',
      icon: BookOpen,
      backgroundColor: '#bdbdbdff',
      screen: 'Profile',
      params: { section: 'readAboutHealth' }
    },
    {
      id: 10,
      title: 'Like Us? Give 5 Stars',
      icon: Star,
      backgroundColor: '#bdbdbdff',
      screen: 'Profile',
      params: { section: 'likeUs' }
    },
    {
      id: 11,
      title: 'Settings',
      icon: SettingsIcon,
      backgroundColor: '#bdbdbdff',
      screen: 'Profile',
      params: { section: 'settings' }
    }
  ];

  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.profileImageContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' }}
            style={styles.profileImage}
          />
        </View>
        <TouchableOpacity 
          style={styles.profileInfo}
          onPress={() => navigateToScreen('Profile', { section: 'profile' })}>
          <Text style={styles.profileName}>Joye Shone</Text>
          <Text style={styles.profileSubtext}>View and edit profile</Text>
        </TouchableOpacity>
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => navigateToScreen(item.screen, item.params)}>
            <ConsistentIcon 
              IconComponent={item.icon} 
              backgroundColor={item.backgroundColor}
            />
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileHeader: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    flexDirection: 'column',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  profileImageContainer: {
    marginBottom: 12,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileInfo: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileSubtext: {
    fontSize: 14,
    color: '#1e88e5',
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  itemTitle: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    fontWeight: '500',
  },
  arrow: {
    fontSize: 18,
    color: '#ccc',
  },
});

export default CustomDrawer;
