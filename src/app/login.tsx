import { useEffect, useState } from "react";
import { Redirect, router } from "expo-router";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useAuth } from "../context/auth";

const theme = {
  colors: {
    background: "#EFF6FF",
    cardBackground: "#FFFFFF",
    primary: "#1D4ED8",
    primaryPressed: "#1E40AF",
    textPrimary: "#111827",
    textSecondary: "#6B7280",
    inputBorder: "#D1D5DB",
    inputBackground: "#F9FAFB",
    inputPlaceholder: "#9CA3AF",
    accent: "#BFDBFE",
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    md: 10,
    lg: 18,
    pill: 999,
  },
} as const;

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const cardProgress = useSharedValue(0);
  const glowProgress = useSharedValue(0);
  const buttonScale = useSharedValue(1);

  useEffect(() => {
    cardProgress.value = withTiming(1, {
      duration: 700,
      easing: Easing.out(Easing.cubic),
    });

    glowProgress.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2600, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [cardProgress, glowProgress]);

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: cardProgress.value,
    transform: [
      { translateY: interpolate(cardProgress.value, [0, 1], [35, 0]) },
      { scale: interpolate(cardProgress.value, [0, 1], [0.96, 1]) },
    ],
  }));

  const glowAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(glowProgress.value, [0, 1], [0, -16]) },
      { scale: interpolate(glowProgress.value, [0, 1], [1, 1.08]) },
    ],
    opacity: interpolate(glowProgress.value, [0, 1], [0.45, 0.85]),
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  if (isAuthenticated) {
    return <Redirect href="/(tabs)/home" />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Animated.View style={[styles.glow, glowAnimatedStyle]} />

        <Animated.View style={[styles.card, cardAnimatedStyle]}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in with your account</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor={theme.colors.inputPlaceholder}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor={theme.colors.inputPlaceholder}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <Animated.View style={buttonAnimatedStyle}>
            <Pressable
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
              onPressIn={() => {
                buttonScale.value = withSpring(0.97, { damping: 16, stiffness: 260 });
              }}
              onPressOut={() => {
                buttonScale.value = withSpring(1, { damping: 16, stiffness: 260 });
              }}
              onPress={() => {
                login();
                router.replace("/(tabs)/home");
              }}
            >
              <Text style={styles.buttonText}>Login</Text>
            </Pressable>
          </Animated.View>
        </Animated.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: theme.spacing.lg,
  },
  glow: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.accent,
    top: 90,
    right: -70,
  },
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    shadowColor: "#111827",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 5,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  subtitle: {
    marginTop: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
    fontSize: 15,
    color: theme.colors.textSecondary,
  },
  formGroup: {
    marginBottom: theme.spacing.md,
  },
  label: {
    marginBottom: theme.spacing.xs,
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textPrimary,
  },
  input: {
    height: 48,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.inputBorder,
    backgroundColor: theme.colors.inputBackground,
    paddingHorizontal: theme.spacing.sm,
    color: theme.colors.textPrimary,
  },
  button: {
    marginTop: theme.spacing.sm,
    height: 50,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
  },
  buttonPressed: {
    backgroundColor: theme.colors.primaryPressed,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
