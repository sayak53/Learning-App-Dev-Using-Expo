import { View, Text, TouchableOpacity 
 } from "react-native";
import { useState } from "react";


export default function HomeScreen() {

  const [count,setCount] = useState(0);
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 10 }}>
      <Text style={{ fontSize: 28, marginBottom: 10, color: "white", }}>
        Counter App
      </Text>

      <Text style={{ fontSize: 40, marginBottom: 20, color: "white" }}>{count}</Text>
      <View style={{flexDirection: "row", gap: 10, marginTop: 20}}>
        <TouchableOpacity style={{ backgroundColor: "#2ecc71", padding: 15, borderRadius: 6 }}
        onPress={() => setCount(count+1)}>
        <Text style={{ color: "white", fontSize: 16 }}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{ backgroundColor: "#2ecc71", padding: 15, borderRadius: 6 }}
        onPress={() => setCount(count-1)}>
        <Text style={{ color: "white", fontSize: 16 }}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{ backgroundColor: "#2ecc71", padding: 15, borderRadius: 6 }}
        onPress={() => setCount(0)}>
        <Text style={{ color: "white", fontSize: 16 }}>RESET</Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );
}