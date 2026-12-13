import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function GradeCalculator() {
  // 1. Boxes to store what the user types
  const [math, setMath] = useState('');
  const [filipino, setFilipino] = useState('');
  const [english, setEnglish] = useState('');
  const [science, setScience] = useState('');

  // 2. Boxes to store the answer
  const [average, setAverage] = useState(0);
  const [result, setResult] = useState('');

  // 3. This runs when you tap the button
  function computeGrade() {
    // Turn text into numbers and add them all up
    let total =
      Number(math) + Number(filipino) + Number(english) + Number(science);

    // Divide by 4 subjects to get the average
    let avg = total / 4;

    // Save the average
    setAverage(avg);

    // Check if Passed or Failed
    if (avg >= 75) {
      setResult('Passed!');
    } else {
      setResult('Failed');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Grade Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Math grade"
        placeholderTextColor="#999"
        value={math}
        onChangeText={setMath}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Filipino grade"
        placeholderTextColor="#999"
        value={filipino}
        onChangeText={setFilipino}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="English grade"
        placeholderTextColor="#999"
        value={english}
        onChangeText={setEnglish}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Science grade"
        placeholderTextColor="#999"
        value={science}
        onChangeText={setScience}
        keyboardType="numeric"
      />

      <Pressable style={styles.button} onPress={computeGrade}>
        <Text style={styles.buttonText}>Compute</Text>
      </Pressable>

      {/* Show the answer */}
      <Text style={styles.answer}>Average: {average}</Text>
      <Text style={styles.answer}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e2e',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#313244',
    color: 'white',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#89b4fa',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  answer: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },
});