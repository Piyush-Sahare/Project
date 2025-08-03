// Mobile/screens/WelcomeScreen.jsx
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/userSlice';
import ProfileDropdown from '../components/ProfileDropdown';

const WelcomeScreen = ({ navigation }) => {
  const user = useSelector((state) => state.user.currentUser);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Welcome, {user.name}!</Text>
      <TouchableOpacity onPress={() => setDropdownVisible(!dropdownVisible)}>
        <Image
          source={{ uri: user.profilePicture || 'https://via.placeholder.com/50' }}
          style={styles.profilePic}
        />
      </TouchableOpacity>
      {dropdownVisible && (
        <ProfileDropdown
          onViewProfile={() => {
            setDropdownVisible(false);
            navigation.navigate('ViewProfile');
          }}
          onLogout={handleLogout}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    marginBottom: 20,
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    position: 'absolute',
    top: 40,
    right: 20,
  },
});

export default WelcomeScreen;