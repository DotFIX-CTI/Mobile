import { Brand, Layout } from "@/constants/theme";
import Background from "@/utils/background";
import React, { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface MainProps {
  children: ReactNode;
  background?: boolean;
}

export default function Main({ children, background }: MainProps) {
  return (
    <View style={styles.wrapper}>
      {background && <Background />}
      <SafeAreaView style={styles.safe}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.main}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  main: {
    flexGrow: 1,
    padding: Layout.authPadding,
    alignItems: "center",
    justifyContent: "center",
  },
});
