import {View,Text} from "react-native";
import { RSAKeychain } from 'react-native-rsa-native';
import * as SecureStore from 'expo-secure-store';
import {SetStateAction, useEffect, useState} from "react";
import Br from "@/app/components/Br";
import 'react-native-quick-crypto';
import jwkGenerator from "@/app/services/jwkGenerator";

const About = () => {
    const [pkey, setKey] = useState("")
    const [signed, setSigned] = useState("")

    useEffect(() => {
        RSAKeychain.generate('poc').then((genkey) => {
            SecureStore.setItem("public",
                genkey.public,
                {requireAuthentication: true})
            const keyFromStore= SecureStore.getItem("public")
            if(keyFromStore!=null){
                console.log(keyFromStore)
               const jwk=jwkGenerator(keyFromStore)
               setKey(JSON.stringify(jwk))
                console.log(jwk)
            }
            else{
                setKey("Not working")
            }
        })
        RSAKeychain.sign("hello", 'poc').then((genSign: SetStateAction<string>)=>setSigned(genSign));
   },[])

   return (
       <View>
           <Text>key: {pkey}</Text>
           <Br/>
           <Text>signed: {signed}</Text>
       </View>
   )
}

export default About