import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FAB from './components/FAB';

export default function App() {
const [count, setCount]= useState(10);


  return (
    <View style={styles.container}>
      <Text style={styles.texthuge}>{count}</Text>

      {/*<Pressable 
      onPress={()=>setCount(count+1)} 
      style={styles.buttomHuge} 
      onLongPress={()=> setCount(0)}>
       
      <text style={{color:'white' , fontSize:20}} >+1</text>
      </Pressable> */}
      <FAB label="+1"
      onPress={()=>setCount(count+1)}
      onLongPress={()=>setCount(0)}
      position="right"
      />
      
      <FAB label="Reset"
      onPress={()=>setCount(0)}
      position="left"
      />

      <StatusBar style="auto" />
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
  texthuge: {
    fontSize: 120,
    fontWeight: '100',
  },
});
