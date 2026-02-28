import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function Login() {
  return (
    <View style={styles.container}>
      <Text>Login screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
