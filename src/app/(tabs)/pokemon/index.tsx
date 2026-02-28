import { useCallback, useEffect, useState } from "react";
import { useRouter } from "expo-router";
import {
  FlatList,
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

type PokemonListItem = {
  name: string;
  url: string;
};

type PokemonApiResponse = {
  next: string | null;
  results: PokemonListItem[];
};

const PAGE_SIZE = 20;

function getPokemonId(url: string) {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

function getPokemonImage(id: string) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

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

export default function PokemonScreen() {
  const router = useRouter();
  const [items, setItems] = useState<PokemonListItem[]>([]);
  const [nextUrl, setNextUrl] = useState<string | null>(
    `https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=0`
  );
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPokemon = useCallback(
    async (isInitial: boolean) => {
      if (!nextUrl) {
        return;
      }
      if (isInitial) {
        setLoadingInitial(true);
      } else {
        setLoadingMore(true);
      }

      setError(null);

      try {
        const response = await fetch(nextUrl);
        if (!response.ok) {
          throw new Error("Failed to fetch pokemon list.");
        }

        const data = (await response.json()) as PokemonApiResponse;
        setItems((prev) => [...prev, ...data.results]);
        setNextUrl(data.next);
      } catch (fetchError) {
        setError(fetchError instanceof Error ? fetchError.message : "Something went wrong.");
      } finally {
        if (isInitial) {
          setLoadingInitial(false);
        } else {
          setLoadingMore(false);
        }
      }
    },
    [nextUrl]
  );

  useEffect(() => {
    loadPokemon(true);
  }, [loadPokemon]);

  const handleLoadMore = () => {
    if (loadingInitial || loadingMore || !nextUrl) {
      return;
    }
    loadPokemon(false);
  };

  const renderItem = ({ item, index }: { item: PokemonListItem; index: number }) => {
    const id = getPokemonId(item.url);

    return (
      <Pressable
        style={styles.card}
        onPress={() => {
          router.push({
            pathname: "/(tabs)/pokemon/[name]",
            params: { name: item.name, id },
          });
        }}
      >
        <View style={styles.imageWrap}>
          <Image source={{ uri: getPokemonImage(id) }} style={styles.image} resizeMode="contain" />
        </View>
        <View style={styles.contentWrap}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.subtitle}>Base Pokemon</Text>
        </View>
        <View style={styles.idBadge}>
          <Text style={styles.idText}>#{id || index + 1}</Text>
        </View>
      </Pressable>
    );
  };

  if (loadingInitial && items.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.listContent}>
          <Text style={styles.title}>Pokemon</Text>
          {Array.from({ length: 6 }).map((_, index) => (
            <View key={index.toString()} style={styles.card}>
              <SkeletonBlock style={styles.skeletonImage} />
              <View style={styles.contentWrap}>
                <SkeletonBlock style={styles.skeletonName} />
                <SkeletonBlock style={styles.skeletonMeta} />
              </View>
              <SkeletonBlock style={styles.skeletonId} />
            </View>
          ))}
        </View>
      </SafeAreaView>
    );
  }

  if (error && items.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            style={styles.retryButton}
            onPress={() => {
              if (!loadingInitial) {
                loadPokemon(true);
              }
            }}
          >
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.name}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        onEndReachedThreshold={0.4}
        onEndReached={handleLoadMore}
        ListHeaderComponent={<Text style={styles.title}>Pokemon</Text>}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footer}>
              <View style={styles.card}>
                <SkeletonBlock style={styles.skeletonImage} />
                <View style={styles.contentWrap}>
                  <SkeletonBlock style={styles.skeletonName} />
                  <SkeletonBlock style={styles.skeletonMeta} />
                </View>
                <SkeletonBlock style={styles.skeletonId} />
              </View>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EDF1F4",
  },
  errorText: {
    color: "#D32F2F",
    fontSize: 14,
    textAlign: "center",
  },
  retryButton: {
    marginTop: 8,
    backgroundColor: "#4B5FD1",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  retryText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  listContent: {
    padding: 16,
    paddingBottom: 120,
    gap: 10,
  },
  title: {
    marginBottom: 8,
    color: "#1E2A33",
    fontSize: 28,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#D8E0E6",
    shadowColor: "#102A43",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  imageWrap: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: "#F3F7FF",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 56,
    height: 56,
  },
  contentWrap: {
    flex: 1,
  },
  name: {
    color: "#2D3D48",
    fontSize: 16,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  subtitle: {
    marginTop: 2,
    color: "#718494",
    fontSize: 12,
    fontWeight: "500",
  },
  idBadge: {
    minWidth: 54,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  idText: {
    color: "#4B5FD1",
    fontSize: 12,
    fontWeight: "700",
  },
  footer: {
    paddingVertical: 16,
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
    width: 64,
    height: 64,
    borderRadius: 14,
  },
  skeletonName: {
    width: "70%",
    height: 18,
    borderRadius: 6,
  },
  skeletonMeta: {
    width: "40%",
    height: 12,
    marginTop: 8,
    borderRadius: 6,
  },
  skeletonId: {
    width: 54,
    height: 32,
    borderRadius: 16,
  },
});
