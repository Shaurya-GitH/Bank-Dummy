import {Button, Text, TextInput, View} from "react-native";
import {useEffect, useState} from "react";
import {useQuery} from "@tanstack/react-query";
import axios from "axios";
import Br from "@/app/components/Br";
import {Link} from "expo-router";
import 'react-native-quick-crypto';

export default function Index() {
    const [count,setCount]=useState(0);
    const [id,setId]=useState("");
    const [name,setName]=useState("Loading...")

    const handleCounter=()=>{
       setCount(count+1) ;
    }

    const getComment=async ()=>{
        const data=await axios.get("https://688c48b7cd9d22dda5cc9337.mockapi.io/api/v1/comments/"+id);
        return data.data;
    }

    const result= useQuery({
        queryKey: ['comment'],
        queryFn: getComment,
        enabled:false,
    })

    useEffect(()=>{
        if(result.data){
            setName(result.data.name)
        }
    },[result.data])


    const handleFetch=()=>{
     result.refetch();
    }

  return (
      <View
          style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
          }}
      >
          <Text>{count}</Text>
          <Button title={"Counter"} onPress={handleCounter}/>
          <Br/>
          <View>
              <TextInput keyboardType='numeric' value={id} onChangeText={setId}/>
              <Button title={"Fetch"} onPress={handleFetch} disabled={id === "0" || id === ""}/>
          </View>
          <View>
              {result.isLoading ? <Text>Loading...</Text> :
                  <Text>{name}</Text>
              }
          </View>
          <Br/>
          <Link href={"./About"}>Go to about </Link>
      </View>
  );
}
