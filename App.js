import React from "react";
import { View, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={[styles.box, styles.box1]} />
      <View style={[styles.box, styles.box2]} />
      <View style={[styles.box, styles.box3]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20  },

  box: {
    width: 80,
    height: 80
  },

  box1: {
    backgroundColor: "red"
  },

  box2: {
    backgroundColor: "blue"
  },

  box3: {
    backgroundColor: "green"
  }
});