import { Brand, Layout } from "@/constants/theme";
import Background from "@/utils/background";
import React, { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface MainProps {
  children: ReactNode;
  background?: boolean;
}

export default function Main({ children, background }: MainProps) {
  return (
    <View style={styles.wrapper}>
      {background && <Background />}
      <SafeAreaView style={styles.main}>{children}</SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  main: {
    flex: 1,
    padding: Layout.authPadding,
    alignItems: "center",
    justifyContent: "center",
  },
});
