// Mobile/screens/ViewProfileScreen.jsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../redux/slices/userSlice';
import ImagePickerComponent from '../components/ImagePickerComponent';
import axios from 'axios';

const ViewProfileScreen = () => {
  const user = useSelector((state) => state.user.currentUser);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [businessName, setBusinessName] = useState(user.businessName);
  const [profilePicture, setProfilePicture] = useState(user.profilePicture);
  const [newImage, setNewImage] = useState(null);
  const dispatch = useDispatch();

  const handleSave = async () => {
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('businessName', businessName);
    if (newImage) {
      formData.append('profilePicture', {
        uri: newImage.uri,
        type: 'image/jpeg',
        name: 'profile.jpg',
      });
    }

    try {
      const res = await axios.put('http://192.168.74.148:5000/api/users/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}`,
        },
      });
      dispatch(updateUser(res.data));
      setEditing(false);
      setNewImage(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
      {editing ? (
        <>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
          />
          <TextInput
            style={styles.input}
            value={businessName}
            onChangeText={setBusinessName}
          />
          <ImagePickerComponent
            image={newImage || { uri: profilePicture }}
            setImage={setNewImage}
          />
          <Button title="Save" onPress={handleSave} />
        </>
      ) : (
        <>
          <Image
            source={{ uri: profilePicture || 'https://via.placeholder.com/100' }}
            style={styles.profilePic}
          />
          <Text>Name: {name}</Text>
          <Text>Email: {email}</Text>
          <Text>Phone: {phone}</Text>
          <Text>Business Name: {businessName}</Text>
          <Button title="Edit" onPress={() => setEditing(true)} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  profilePic: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    padding: 10,
    margin: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});

export default ViewProfileScreen;