import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Link } from 'react-native'

const Index = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  return (
    <View style={styles.container}>
       <Text style={styles.title}>Sign In</Text>

       <TextInput
        style={styles.input}
        placeholder="Username"
       />

       <TextInput 
        style={styles.input}
        placeholder="Password"
       />

      <TouchableOpacity style={styles.button}>
        <Text>Sign In</Text>
      </TouchableOpacity>

      <Text onPress={()=> router.push('/signup')}>Sign Up</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '30%',
    height: 40,
    borderWidth: 1,
    borderColor: 'gray',
    marginBottom: 20,
    paddingHorizontal: 10,
    borderRadius: 5,
    backgroundColor: '#f0f0f0',
  },
  button: {
    width: '30%',
    height: 40,
    backgroundColor: '#1253a7ff',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
})

export default Index;



