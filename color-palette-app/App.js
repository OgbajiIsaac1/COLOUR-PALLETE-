import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Alert,
  ScrollView,
  StatusBar 
} from 'react-native';
import * as Clipboard from 'expo-clipboard';

export default function App() {
  const [colors, setColors] = useState([]);

  // Function to generate a random hex color
  const generateRandomColor = () => {
    return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
  };

  // Function to generate the initial palette
  const generatePalette = () => {
    const newColors = [];
    for (let i = 0; i < 5; i++) {
      newColors.push(generateRandomColor());
    }
    setColors(newColors);
  };

  // Function to copy color to clipboard
  const copyToClipboard = async (color) => {
    await Clipboard.setStringAsync(color);
    Alert.alert('Copied!', `${color} copied to clipboard.`);
  };

  // Generate initial palette on component mount
  useEffect(() => {
    generatePalette();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Color Palette Generator</Text>
      
      <ScrollView contentContainerStyle={styles.paletteContainer}>
        {colors.map((color, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.colorSwatch, { backgroundColor: color }]}
            onPress={() => copyToClipboard(color)}
          >
            <Text style={styles.colorText}>{color}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <TouchableOpacity style={styles.generateButton} onPress={generatePalette}>
        <Text style={styles.buttonText}>Generate New Palette</Text>
      </TouchableOpacity>
      
      <Text style={styles.instructions}>Tap on a color to copy its HEX code</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f3f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 30,
    textAlign: 'center',
  },
  paletteContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  colorSwatch: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  colorText: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    color: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    fontSize: 16,
    fontWeight: '500',
    overflow: 'hidden',
  },
  generateButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  instructions: {
    color: '#7f8c8d',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
  },
});