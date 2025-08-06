import {View,Text} from "react-native";
import { RSAKeychain } from 'react-native-rsa-native';
import * as SecureStore from 'expo-secure-store';
import {SetStateAction, useEffect, useState} from "react";
import * as jose from 'jose'
import Br from "@/app/components/Br";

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
                const spki =keyFromStore
                    .replace('-----BEGIN RSA PUBLIC KEY-----', '')
                    .replace('-----END RSA PUBLIC KEY-----', '')
                    .replace(/\s/g, '');
                jose.importSPKI(spki,'RS256').then((pem)=>{
                    jose.exportJWK(pem).then((jwk)=>{
                        setKey(JSON.stringify(jwk))
                    })
               }).catch((err)=>{
                  setKey(err.message)
                })
            }
            else{
                setKey("Not working ")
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