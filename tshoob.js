import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ua tshoob ua kos, Mus cha soj</Text>
      <Text style={styles.text}>
        Lub thiab caw no tho hu phone rau luab ua thia, yog luab nyob tsev yuj ma mus.
        khoj tua koj tus nxthais lawm,yuav khoj mus ua neej kos visheng, los keequa tsheejqua los tsheejye
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    textAlign: "center",
  },
}); 