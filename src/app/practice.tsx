import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';


export default function Practice() {
    const [fristName, setfristName] = useState('');
    const [LastName, setLastName] = useState('');
    const [fullName, setFullName] = useState('');
    
    function Submit() {
        setFullName(fristName + ' ' + LastName);
    }

    return (
        <View style={styles.continer}>
            <TextInput style={styles.TextInput} placeholder="Enter Your Frist Name:" placeholderTextColor={"grey"} value={fristName} onChangeText={setfristName} ></TextInput>

            <TextInput style={styles.TextInput} placeholder="Enter Your Last Name:" placeholderTextColor={"grey"} value={LastName} onChangeText={setLastName}></TextInput>

            <Pressable style={styles.button} onPress={Submit}>
                <Text style={styles.buttonText}>Submit</Text>
            </Pressable>

            <Text>Full: {fullName}</Text>
        </View>
    )
};

const styles = StyleSheet.create({
    continer: {
        flex: 1,
        justifyContent: "center",
        textAlign: "center",
        padding: 20,
    },
    TextInput: {
        backgroundColor: "black",
        color: "white",
        borderRadius: 8,
        padding: 20,
        marginBottom: 15,
        fontSize: 17,
    },
    button: {
        backgroundColor: "black",
        padding: 20,
        borderRadius: 8,
    },
    buttonText: {
        color: "white",
        textAlign: "center"
    }
})


