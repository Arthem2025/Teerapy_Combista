import { View, Text, StyleSheet, TextInput, TouchableOpacity, Keyboard } from 'react-native'
import { router } from 'expo-router'
import { useState } from 'react'
import { useGoals } from '../hooks/useGoals'

const Signup = () => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const { createGoal} = useGoals()

    const signUpButton = async () => {
        Keyboard.dismiss()

        await createGoal({ username, password });
        setUsername("");
        setPassword("");
        router.push('/')  
    }
    return (
        
        <View style={styles.container}>
            <Text style={styles.title}>Sign Up</Text>

            <TextInput
                style={styles.input}
                placeholder="Create Username"
                value={username}
                onChangeText={setUsername}
            />


            <TextInput
                style={styles.input}
                placeholder="Create Password"
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button} onPress={signUpButton}>
             <Text>Sign Up</Text>
             </TouchableOpacity>

            <Text onPress={() => router.push('/')}>Sign In</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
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
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
      },
      uttonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
      },
      button: {
        width: '30%',
        height: 40,
        backgroundColor: '#1253a7ff',
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
      },

})

export default Signup;