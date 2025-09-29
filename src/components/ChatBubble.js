import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ChatBubble({ text, type }) {
  return (
    <View style={[styles.bubble,type==="user"?styles.user:styles.bot]}>
      <Text>{text}</Text>
    </View>
  );
}
const styles=StyleSheet.create({
  bubble:{margin:5,padding:10,borderRadius:10, maxWidth:"70%"},
  user:{alignSelf:"flex-end", backgroundColor:"#ddf"},
  bot:{alignSelf:"flex-start", backgroundColor:"#eee"}
});