import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput , Image } from 'react-native';

const App = () => {
  const programmingLanguages = [
    { id: 1, name: 'JavaScript', image: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png' },
    { id: 2, name: 'Python', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6ZMz1hjBcRWGS-Jg8kcHK2eJI_p4aRp_NZw&s' },
    { id: 3, name: 'Java', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdGBYtWq9-dHTDz4kQct6UosrCZeOkN3tGsw&s' },
    { id: 4, name: 'C#', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD3blwEjzoZLcluCn85YI5ZDlsjlU5v2UO4Q&s' },
    { id: 5, name: 'Ruby', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoh-0ARrZ4Sj2UUx1gOSiQIc73zI6k_PIuAg&s' },
    { id: 6, name: 'Go', image: 'https://go.dev/blog/go-brand/Go-Logo/PNG/Go-Logo_Blue.png' },
  ];

   return (
    <View style={styles.container}>
      <Text style={styles.heading}>Programming Languages</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {programmingLanguages.map(lang => (
          <View key={lang.id} style={styles.card}>
            <Image source={{ uri: lang.image }} style={styles.image} />
          </View>
        ))}
      </ScrollView>
      <TextInput
        style={styles.input}
        placeholder="What is your favorite programming language from the list above?"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10, // Khoảng cách giữa tiêu đề và danh sách
  },
  scrollContainer: {
    alignItems: 'center',
    marginBottom: 20, // Khoảng cách giữa danh sách và ô nhập liệu
  },
  card: {
    marginHorizontal: 10,
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 20,
  },
  image: {
    width: 80,
    height: 80,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    width: '100%',
    borderRadius: 5,
  },
});

export default App;
