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





// import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
// import { Link, router } from 'expo-router';

// export default function HomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Home Screen</Text>

//       {/* Way 1: Using Link */}
//       <Link href="/profile" style={styles.link}>
//         Go to Profile (Link)
//       </Link>

//       {/* Way 2: Using a button with router.push */}
//       <TouchableOpacity 
//         style={styles.button} 
//         onPress={() => router.push('/profile')}
//       >
//         <Text style={styles.buttonText}>Go to Profile (Button)</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1e1e2e',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 16,
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     color: '#ffffff',
//   },
//   link: {
//     color: '#89b4fa',
//     fontSize: 18,
//     textDecorationLine: 'underline',
//   },
//   button: {
//     backgroundColor: '#a6e3a1',
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 10,
//   },
//   buttonText: {
//     color: '#11111b',
//     fontWeight: 'bold',
//   },
// });



// import { useState } from 'react';
// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// export default function HomeScreen() {
//   const [count, setCount ] = useState(0);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>My First Mobile App</Text>
//       <Text style={styles.counter}>You Tapped {count} times</Text>

//       <TouchableOpacity 
//       style={styles.button} 
//       onPress={() => setCount(count + 1)}
//       >

//         <Text style={styles.buttonText}>Tap Me!</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1e1e2e',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   title: {
//     fontSize: 26,
//     fontWeight:  'bold',
//     color: 'white',
//     marginBottom: 10,
//   },
//   counter: {
//     fontSize: 18,
//     color: '#a6adc8',
//     marginBottom: 24,
//   },
//   button: {
//     backgroundColor: '#89b4fa',
//     paddingVertical: 12,
//     paddingHorizontal: 28,
//     borderRadius: 10,
//   },
//   buttonText: {
//     color: '#11111b',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// })