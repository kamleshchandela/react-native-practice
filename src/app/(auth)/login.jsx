import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput } from "react-native";

function Login () {
    const [name ,setName] = useState("") ; 
    const [email ,setEmail] = useState("") ; 
    // AsyncStorage.removeItem("name")
    // AsyncStorage.removeItem("email")
    async function fun () {
        let a = await AsyncStorage.getItem("name") ; 
        let b = await AsyncStorage.getItem("email") ; 
        if(name!=a && email!=b){
            router.push("/") ; 
        }

    }
    return (
        <>

            <Text style={{paddingTop:50}}>
                Login Page

            </Text>

            <TextInput value={name} onChangeText={setName} />
            <TextInput value={email} onChangeText={setEmail} />

            <Button title="set" onPress={fun} />
            <Button title="signup" onPress={()=>router.replace("./signup")} />
        
        
        </>
    )
}

export default Login ; 