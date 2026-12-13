import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput } from 'react-native';



export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if(email === '' || password === '') {
            Alert.alert('Missing Info ', 'Please enter Your Password.');
            return;  
    }

    Alert.alert('Welcome', `Logged in as ${email}`);
}

return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

        <Text style={styles.title}>Sign In</Text>

        <TextInput style={styles.input} placeholder='Enter Your Email' placeholderTextColor={'#6c7086'} value={email} onChangeText={setEmail} keyboardType='email-address' autoCapitalize='none'/>

        <TextInput style={styles.input} placeholder='Enter Your Password' placeholderTextColor={'#6c7086'} value={password} onChangeText={setPassword} secureTextEntry={true}/>


        {/* <Pressable onPress={() => console.log('Tapped')} style={({ pressed }) => [ styles.button, pressed && styles.button, ]}>

            <Text style={styles.buttonText}>log In</Text>
        </Pressable> */}

        <Pressable style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Log In</Text>
        </Pressable>
    </KeyboardAvoidingView>
);

}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#1e1e2e',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#313244',
    color: '#ffffff',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#89b4fa',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#11111b',
    fontSize: 16,
    fontWeight: 'bold',
  },
})