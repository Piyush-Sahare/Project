// Mobile/components/ProfileDropdown.jsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ProfileDropdown = ({ onViewProfile, onLogout }) => {
  return (
    <View style={styles.dropdown}>
      <TouchableOpacity onPress={onViewProfile}>
        <Text style={styles.dropdownItem}>View Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onLogout}>
        <Text style={styles.dropdownItem}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    position: 'absolute',
    top: 80,
    right: 20,
    backgroundColor: 'white',
    borderRadius: 5,
    padding: 10,
    elevation: 5,
  },
  dropdownItem: {
    padding: 10,
  },
});

export default ProfileDropdown;