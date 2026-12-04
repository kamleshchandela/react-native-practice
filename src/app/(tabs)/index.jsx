import { useEffect, useState } from 'react';
import { Text, View, Button, StyleSheet } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage"
import { router } from 'expo-router';
import * as LocalAuthantication from "expo-local-authentication"

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState('Neutral');

  useEffect(() => {
    const k = async ()=> {
      // await AsyncStorage.removeItem("name") ; 
      // await AsyncStorage.removeItem("email") ; 
      let a = await AsyncStorage.getItem("name");
      let b = await AsyncStorage.getItem("email");
      if (!a && !b) {
        // console.log("okokokoko");
        router.replace("/(auth)/login");

      }
    }
    k() ; 

  }, [])

  async function check () {
            const a = await LocalAuthantication.isEnrolledAsync() ; 
            console.log(a) ; 
            if(a){
                const x = await LocalAuthantication.authenticateAsync() ; 
                console.log("ans" , x) ; 
                if(x.success){
                    router.push("/(auth)/data") ; 
                }
            }
        } ; 

  

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kamlesh</Text>

      <Button title="data" onPress={check} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 18,
    color: '#555',
  },
  counter: {
    fontSize: 50,
    fontWeight: 'bold',
  },
});