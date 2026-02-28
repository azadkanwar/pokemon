import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const stats = [
  { label: "Tier Points", value: "7,500" },
  { label: "Free Play Points", value: "220" },
  { label: "Comps", value: "$50.99" },
];

const messages = [
  {
    title: "Poker Face Showdown",
    description: "Hold'em or Fold'em. Prove your skills at the poker table.",
    image: require("../../../assets/images/tutorial-web.png"),
  },
  {
    title: "Blackjack Battle",
    description: "Beat the dealer and take your streak to the top.",
    image: require("../../../assets/images/react-logo.png"),
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <MaterialCommunityIcons name="slot-machine-outline" size={28} color="#FFFFFF" />
          <Text style={styles.headerTitle}>Product Title</Text>
        </View>

        <View style={styles.headerIcons}>
          <View>
            <Ionicons name="mail-outline" size={24} color="#FFFFFF" />
            <View style={styles.dot} />
          </View>
          <Ionicons name="person-circle-outline" size={30} color="#FFFFFF" />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.profileLeft}>
            <Image source={require("../../../assets/images/logo-glow.png")} style={styles.avatar} />
            <View>
              <Text style={styles.profileName}>Michael Sebastia...</Text>
              <Text style={styles.profileTier}>Sapphire Tier</Text>
            </View>
          </View>

          <View style={styles.profileRight}>
            <View style={styles.badgeCard}>
              <Text style={styles.badgeTop}>WINABUNCH</Text>
              <Text style={styles.badgeBottom}>Sapphire</Text>
            </View>
            <Ionicons name="chevron-forward" size={26} color="#415362" />
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.statsRow}>
            {stats.map((item) => (
              <View key={item.label} style={styles.statItem}>
                <Text style={styles.statLabel}>{item.label}</Text>
                <Text style={styles.statValue}>{item.value}</Text>
              </View>
            ))}
          </View>
          <Pressable style={styles.challengeButton}>
            <Text style={styles.challengeText}>Active challenges</Text>
            <View style={styles.challengeBadge}>
              <Text style={styles.challengeCount}>99</Text>
            </View>
          </Pressable>
        </View>

        <View style={styles.cashlessCard}>
          <Text style={styles.cashlessTitle}>Try Cashless Play!</Text>
          <Text style={styles.cashlessSubtitle}>Use your digital wallet for cashless play!</Text>
          <Pressable style={styles.connectButton}>
            <Text style={styles.connectText}>Connect to Slot</Text>
          </Pressable>
        </View>

        <View style={styles.messagesHeadingRow}>
          <Text style={styles.messagesTitle}>Recent Messages</Text>
          <Text style={styles.viewAll}>View All</Text>
        </View>

        {messages.map((item) => (
          <Pressable key={item.title} style={styles.messageCard}>
            <Image source={item.image} style={styles.messageImage} />
            <View style={styles.messageTextWrap}>
              <Text style={styles.messageTitle}>{item.title}</Text>
              <Text numberOfLines={2} style={styles.messageBody}>
                {item.description}
              </Text>
            </View>
          </Pressable>
        ))}

        <View style={styles.promoCard}>
          <Text style={styles.promoText}>Casino Royale Adventure: Play Slots, Cards & Hit the Jackpot!</Text>
          <Pressable style={styles.enterButton}>
            <Text style={styles.enterText}>Enter</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E5EAEE",
  },
  header: {
    minHeight: 92,
    backgroundColor: "#4B4BC8",
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 40 / 2,
    fontWeight: "700",
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  dot: {
    position: "absolute",
    right: -2,
    top: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FF1E1E",
  },
  content: {
    padding: 14,
    gap: 14,
    paddingBottom: 28,
  },
  profileCard: {
    backgroundColor: "#F4F7F9",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  profileLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flexShrink: 1,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },
  profileName: {
    fontSize: 20 / 1.2,
    fontWeight: "700",
    color: "#394A54",
  },
  profileTier: {
    marginTop: 2,
    fontSize: 17 / 1.2,
    color: "#506A79",
  },
  profileRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  badgeCard: {
    width: 110,
    height: 62,
    borderRadius: 10,
    backgroundColor: "#2A8AE7",
    justifyContent: "space-between",
    padding: 8,
  },
  badgeTop: {
    color: "#D8EDFF",
    fontSize: 10,
    fontWeight: "700",
  },
  badgeBottom: {
    color: "#FFFFFF",
    alignSelf: "flex-end",
    fontSize: 11,
    fontWeight: "700",
  },
  sectionCard: {
    backgroundColor: "#F4F7F9",
    borderRadius: 16,
    padding: 14,
    gap: 14,
  },
  sectionTitle: {
    color: "#3A4B55",
    fontSize: 24 / 1.2,
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
  },
  statItem: {
    flex: 1,
    borderColor: "#C6D0D7",
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  statLabel: {
    color: "#718A9A",
    fontSize: 13,
    marginBottom: 6,
  },
  statValue: {
    color: "#3B4D58",
    fontSize: 17,
    fontWeight: "700",
  },
  challengeButton: {
    backgroundColor: "#FF8200",
    borderRadius: 16,
    minHeight: 58,
    paddingHorizontal: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  challengeText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 20 / 1.2,
  },
  challengeBadge: {
    backgroundColor: "#FFFFFF",
    width: 50,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  challengeCount: {
    color: "#111827",
    fontSize: 20 / 1.2,
    fontWeight: "700",
  },
  cashlessCard: {
    borderRadius: 20,
    padding: 18,
    backgroundColor: "#3236B5",
    gap: 8,
  },
  cashlessTitle: {
    color: "#FFFFFF",
    fontSize: 23 / 1.2,
    fontWeight: "700",
  },
  cashlessSubtitle: {
    color: "#E8EEFF",
    fontSize: 18 / 1.2,
    marginBottom: 10,
  },
  connectButton: {
    minHeight: 58,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#5776E9",
  },
  connectText: {
    color: "#FFFFFF",
    fontSize: 20 / 1.2,
    fontWeight: "700",
  },
  messagesHeadingRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: 2,
  },
  messagesTitle: {
    color: "#3A4B55",
    fontSize: 24 / 1.2,
    fontWeight: "600",
  },
  viewAll: {
    color: "#4A67F2",
    fontSize: 18 / 1.2,
    fontWeight: "600",
  },
  messageCard: {
    backgroundColor: "#F4F7F9",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  messageImage: {
    width: 84,
    height: 84,
    borderRadius: 10,
  },
  messageTextWrap: {
    flex: 1,
  },
  messageTitle: {
    color: "#334651",
    fontSize: 20 / 1.2,
    fontWeight: "700",
    marginBottom: 4,
  },
  messageBody: {
    color: "#5B7382",
    fontSize: 16 / 1.2,
    lineHeight: 22,
  },
  promoCard: {
    minHeight: 134,
    borderRadius: 22,
    padding: 16,
    backgroundColor: "#0E1014",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  promoText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 20 / 1.2,
    lineHeight: 34,
    fontWeight: "600",
  },
  enterButton: {
    width: 98,
    height: 68,
    borderRadius: 14,
    backgroundColor: "#5C7CFA",
    alignItems: "center",
    justifyContent: "center",
  },
  enterText: {
    color: "#FFFFFF",
    fontSize: 20 / 1.2,
    fontWeight: "700",
  },
});
