import "./global.css"
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import ProductCard from "./components/ProductCard";
import products from "./data";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nattapong บื้อ Shop </Text>
      <ScrollView className="flex-1 p-4">
        {products.map((p) =>(
          <ProductCard key={p.id} name= {p.name} price ={p.price} image={p.image}/>
          
        ))}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text:{
    fontSize: 100
  },
});
