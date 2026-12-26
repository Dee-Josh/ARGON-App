import { useRouter } from "expo-router";
import { ImageBackground, Pressable, StyleSheet, TextInput, View, SafeAreaView } from "react-native";
import { Button, Provider as PaperProvider, Text } from 'react-native-paper';

// later you can return button to react native paper and use button instead of pressable


  const colors = {
    green: '#58B65A',
    darkBlue: '#1B242D',
    white: '#FFF',
  }


export default function ForgotPassword() {
  const router = useRouter();

  return (
    <PaperProvider>
      {/* <SafeAreaView> */}
        <ImageBackground source={require('@/assets/gradient-bg.png')} style={styles.imageBackground}>
        <Pressable onPress={router.back} style={{marginTop: 50, marginLeft: 30}}>
          <Text style={{fontWeight: 'bold'}}> Back</Text>{/* replace with back arrow */}
        </Pressable>
          <View style={styles.container}>
            <Text style={styles.welcomeText} variant="headlineMedium">FORGOT PASSWORD</Text>
            <TextInput
              style={styles.input} 
              placeholder="Enter Email"
              />
            <Pressable style={styles.btn}>
              <Text style={{fontWeight: 'bold', color: '#fff', fontSize: 20}}>Send Code</Text>
            </Pressable>
            {/* then verification  code */}
          </View>
        </ImageBackground>
      {/* </SafeAreaView> */}
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    // backgroundColor: '#f5f5f5',
    padding: 15,
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    // backgroundColor: 'green',
    // height: 20,
  },
  welcomeText: {
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#999",
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 18,
    fontSize: 16,
  },
  btn: {
    marginTop: 30,
    backgroundColor: colors.green,
    paddingVertical: 12,
    borderRadius: 100,
    alignItems: 'center',
  },

})