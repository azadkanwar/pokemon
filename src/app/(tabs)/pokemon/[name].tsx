import { Ionicons } from "@expo/vector-icons";
import { Redirect, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Image,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useAuth } from "../../../context/auth";

type PokemonDetails = {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
};

function SkeletonBlock({ style }: { style?: StyleProp<ViewStyle> }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 1100, easing: Easing.linear }),
      -1,
      false
    );
  }, [progress]);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(progress.value, [0, 1], [-180, 180]) }],
  }));

  return (
    <View style={[styles.skeletonBase, style]}>
      <Animated.View style={[styles.skeletonShimmer, shimmerStyle]} />
    </View>
  );
}

export default function PokemonDetailsScreen() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name?: string }>();
  const pokemonName = useMemo(() => String(name ?? "").toLowerCase(), [name]);

  const [data, setData] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchDetails = async () => {
      if (!pokemonName) {
        setError("Pokemon not found.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        if (!response.ok) {
          throw new Error("Failed to fetch pokemon details.");
        }

        const result = (await response.json()) as PokemonDetails;
        if (mounted) {
          setData(result);
        }
      } catch (fetchError) {
        if (mounted) {
          setError(fetchError instanceof Error ? fetchError.message : "Something went wrong.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchDetails();

    return () => {
      mounted = false;
    };
  }, [pokemonName]);

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  const imageUrl = data
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`
    : "";

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color="#1E2A33" />
        </Pressable>
        <Text style={styles.headerTitle}>Pokemon Details</Text>
        <View style={styles.spacer} />
      </View>

      {loading ? (
        <View style={styles.card}>
          <SkeletonBlock style={styles.skeletonImage} />
          <SkeletonBlock style={styles.skeletonName} />
          <SkeletonBlock style={styles.skeletonId} />

          <View style={styles.row}>
            <SkeletonBlock style={styles.skeletonLabel} />
            <SkeletonBlock style={styles.skeletonValue} />
          </View>
          <View style={styles.row}>
            <SkeletonBlock style={styles.skeletonLabel} />
            <SkeletonBlock style={styles.skeletonValue} />
          </View>
          <View style={styles.row}>
            <SkeletonBlock style={styles.skeletonLabel} />
            <SkeletonBlock style={styles.skeletonWideValue} />
          </View>
          <View style={styles.row}>
            <SkeletonBlock style={styles.skeletonLabel} />
            <SkeletonBlock style={styles.skeletonWideValue} />
          </View>
        </View>
      ) : error || !data ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error ?? "No details found."}</Text>
        </View>
      ) : (
        <View style={styles.card}>
          <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.idText}>#{data.id}</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Height</Text>
            <Text style={styles.value}>{data.height}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Weight</Text>
            <Text style={styles.value}>{data.weight}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Types</Text>
            <Text style={styles.value}>{data.types.map((t) => t.type.name).join(", ")}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Abilities</Text>
            <Text style={styles.value}>{data.abilities.map((a) => a.ability.name).join(", ")}</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EDF1F4",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#D8E0E6",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E2A33",
  },
  spacer: {
    width: 36,
    height: 36,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    color: "#D32F2F",
    fontSize: 14,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D8E0E6",
  },
  image: {
    width: "100%",
    height: 220,
    marginBottom: 10,
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1E2A33",
    textTransform: "capitalize",
  },
  idText: {
    marginTop: 4,
    marginBottom: 14,
    color: "#647786",
    fontSize: 14,
    fontWeight: "600",
  },
  row: {
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#EEF2F5",
  },
  label: {
    color: "#647786",
    fontSize: 13,
    marginBottom: 2,
  },
  value: {
    color: "#1E2A33",
    fontSize: 16,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  skeletonBase: {
    overflow: "hidden",
    backgroundColor: "#E2E8F0",
    borderRadius: 12,
  },
  skeletonShimmer: {
    width: 90,
    height: "100%",
    backgroundColor: "rgba(255,255,255,0.6)",
  },
  skeletonImage: {
    width: "100%",
    height: 220,
    marginBottom: 10,
    borderRadius: 12,
  },
  skeletonName: {
    width: "52%",
    height: 30,
    borderRadius: 8,
  },
  skeletonId: {
    width: "24%",
    height: 16,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 12,
  },
  skeletonLabel: {
    width: "20%",
    height: 13,
    borderRadius: 6,
    marginBottom: 6,
  },
  skeletonValue: {
    width: "32%",
    height: 18,
    borderRadius: 6,
  },
  skeletonWideValue: {
    width: "70%",
    height: 18,
    borderRadius: 6,
  },
});
