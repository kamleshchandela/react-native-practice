import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput } from "react-native";

function Login () {
    const [name ,setName] = useState("") ; 
    const [email ,setEmail] = useState("") ; 
    async function fun () {
        if(name!="" && email!=""){
            await AsyncStorage.setItem("name" , name) ; 
            await AsyncStorage.setItem("email" , email) ; 

            router.replace("/") ; 
        }

    }
    return (
        <>

            <Text style={{paddingTop:50}}>
                Signup Page

            </Text>

            <TextInput value={name} onChangeText={setName} />
            <TextInput value={email} onChangeText={setEmail} />

            <Button title="set" onPress={fun} />
            <Button title="login" onPress={()=>router.replace("./login")} />
        
        
        </>
    )
}

export default Login ; 