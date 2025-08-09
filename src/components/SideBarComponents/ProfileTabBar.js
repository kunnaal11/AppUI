import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  Alert,
  ScrollView 
} from 'react-native';

const ProfileTabBar = () => {
  const [profileInfo, setProfileInfo] = useState({
    name: 'Joye Shone',
    email: 'joye.shone@example.com',
    phone: '+91 98765 43210',
    age: '28',
    gender: 'Male',
    bloodGroup: 'O+',
    address: 'Pune, Maharashtra',
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    if (!profileInfo.name || !profileInfo.email || !profileInfo.phone) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    
    Alert.alert('Success', 'Profile updated successfully!');
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original values if needed
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.profileImageContainer}>
          <Image 
            source={{uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'}}
            style={styles.profileImage}
          />
          <TouchableOpacity style={styles.editImageButton}>
            <Text style={styles.editImageIcon}>📷</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.profileNameSection}>
          <Text style={styles.profileName}>{profileInfo.name}</Text>
         {/* <Text style={styles.profileCompletion}>Profile 9% completed</Text> */}
        </View>
        
        <TouchableOpacity 
          style={styles.editButton}
          onPress={isEditing ? handleCancel : handleEdit}>
          <Text style={styles.editButtonText}>
            {isEditing ? 'Cancel' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Basic Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Basic Information</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Full Name *</Text>
          <TextInput
            style={[styles.input, isEditing && styles.inputEditable]}
            placeholder="Enter your full name"
            value={profileInfo.name}
            editable={isEditing}
            onChangeText={text => setProfileInfo({ ...profileInfo, name: text })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email Address *</Text>
          <TextInput
            style={[styles.input, isEditing && styles.inputEditable]}
            placeholder="Enter your email"
            value={profileInfo.email}
            editable={isEditing}
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={text => setProfileInfo({ ...profileInfo, email: text })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Phone Number *</Text>
          <TextInput
            style={[styles.input, isEditing && styles.inputEditable]}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
            value={profileInfo.phone}
            editable={isEditing}
            onChangeText={text => setProfileInfo({ ...profileInfo, phone: text })}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.inputLabel}>Age</Text>
            <TextInput
              style={[styles.input, isEditing && styles.inputEditable]}
              placeholder="Age"
              keyboardType="numeric"
              value={profileInfo.age}
              editable={isEditing}
              onChangeText={text => setProfileInfo({ ...profileInfo, age: text })}
            />
          </View>

          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.inputLabel}>Gender</Text>
            <TextInput
              style={[styles.input, isEditing && styles.inputEditable]}
              placeholder="Gender"
              value={profileInfo.gender}
              editable={isEditing}
              onChangeText={text => setProfileInfo({ ...profileInfo, gender: text })}
            />
          </View>
        </View>
      </View>

      {/* Medical Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Medical Information</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Blood Group</Text>
          <TextInput
            style={[styles.input, isEditing && styles.inputEditable]}
            placeholder="Blood Group (e.g., O+)"
            value={profileInfo.bloodGroup}
            editable={isEditing}
            onChangeText={text => setProfileInfo({ ...profileInfo, bloodGroup: text })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Address</Text>
          <TextInput
            style={[styles.input, styles.textArea, isEditing && styles.inputEditable]}
            placeholder="Enter your address"
            value={profileInfo.address}
            editable={isEditing}
            multiline
            numberOfLines={3}
            onChangeText={text => setProfileInfo({ ...profileInfo, address: text })}
          />
        </View>
      </View>

      {/* Emergency Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Contact</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Add Emergency Contact</Text>
        </TouchableOpacity>
      </View>

      {/* Save Button */}
      {isEditing && (
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      )}

      {/* Account Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Settings</Text>
        
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Change Password</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Privacy Settings</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Notification Preferences</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileHeader: {
    backgroundColor: '#fff',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  profileImageContainer: {
    position: 'relative',
    marginRight: 16,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  editImageButton: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: '#1e88e5',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editImageIcon: {
    fontSize: 12,
  },
  profileNameSection: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileCompletion: {
    fontSize: 14,
    color: '#666',
  },
  editButton: {
    backgroundColor: '#1e88e5',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8f9fa',
    padding: 14,
    borderRadius: 8,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  inputEditable: {
    backgroundColor: '#fff',
    borderColor: '#1e88e5',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  addButton: {
    borderWidth: 2,
    borderColor: '#1e88e5',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#1e88e5',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#28328C',
    margin: 20,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingText: {
    fontSize: 16,
    color: '#333',
  },
  arrow: {
    fontSize: 18,
    color: '#ccc',
  },
});

export default ProfileTabBar;