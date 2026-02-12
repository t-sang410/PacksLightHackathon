import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, CheckCircle2 } from "lucide-react-native";
import { Image } from "expo-image";
import Animated, { FadeInDown, SlideInUp } from "react-native-reanimated";
import { useRevenueCat } from "../../components/RevenueCatProvider";
import InkStampButton from "../../components/InkStampButton";

const PACK_DATA: Record<string, any> = {
    "soft-reset": {
        title: "Soft Reset Month",
        subtitle: "The 30 Day Journey",
        description: "Reclaim your mental space. This 30-day cinematic sequence helps you detach from the digital noise and reset your inner compass.",
        image: require("../../assets/images/soft-reset-bg.png"),
        features: ["Daily Audio Prompts", "Digital Detox Guide", "Sleep Hygiene Protocols", "Journaling Templates"],
        color: "#15803d",
        isPremium: false
    },
    "dream-trip": {
        title: "Dream Trip to Reality",
        subtitle: "Manifest Your Boundless Travel",
        description: "Stop dreaming, start packing. A high-fidelity blueprint to planning, saving for, and booking your bucket list trip in 6 months.",
        price: "$9.99",
        image: require("../../assets/images/dream-trip-bg.png"),
        features: ["Budget Calculator", "Flight Deal Alerts", "Itinerary Builder", "Visa Guide"],
        color: "#1E3A8A",
        isPremium: true
    },
    "main-character": {
        title: "Main Character Energy",
        subtitle: "Live Boldly, Print Your Path",
        description: "Become the protagonist of your own life. Challenges designed to boost confidence, charisma, and serendipity.",
        price: "$4.99",
        image: require("../../assets/images/main-character-bg.png"),
        features: ["Confidence Challenges", "Style Guide", "Social Scripts", "Networking Hacks"],
        color: "#C0392B",
        isPremium: true
    },
    "career-upgrade": {
        title: "Career Upgrade",
        subtitle: "Level Up Your Professional Story",
        description: "Strategically pivot your career or get that promotion. Actionable advice for the modern professional.",
        price: "$14.99",
        image: require("../../assets/images/dream-trip-bg.png"),
        features: ["Resume Templates", "Negotiation Scripts", "LinkedIn Optimization", "Interview Prep"],
        color: "#E76F51",
        isPremium: true
    }
};

export default function PackDetailsScreen() {
    const { id } = useLocalSearchParams();
    const { isPro } = useRevenueCat();
    const router = useRouter();
    const pack = PACK_DATA[id as string];

    const isUnlocked = !pack?.isPremium || isPro;

    if (!pack) return null;

    return (
        <View style={styles.container}>
            <Image
                source={pack.image}
                style={styles.heroImage}
                contentFit="cover"
            />
            {/* Vintage Gradient Overlay */}
            <View style={styles.overlay} />

            <SafeAreaView style={styles.safeArea}>
                <TouchableOpacity
                    onPress={() => router.back()}
                    style={styles.backButton}
                >
                    <ArrowLeft size={24} color="white" />
                </TouchableOpacity>

                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Animated.View
                        entering={SlideInUp.springify()}
                        style={styles.contentCard}
                    >
                        {/* Luggage Tag Notches */}
                        <View style={[styles.notch, styles.notchLeft]} />
                        <View style={[styles.notch, styles.notchRight]} />

                        <Text style={styles.subtitle}>{pack.subtitle}</Text>
                        <Text style={styles.title}>{pack.title}</Text>

                        <View style={styles.priceBadge}>
                            <Text style={styles.priceText}>
                                {pack.isPremium ? "PRO ACCESS REQUIRED" : "COMPLIMENTARY"}
                            </Text>
                        </View>

                        <Text style={styles.description}>
                            {pack.description}
                        </Text>

                        <Text style={styles.sectionHeader}>Included in this pack</Text>

                        <View style={styles.featureList}>
                            {pack.features.map((feature: string, i: number) => (
                                <Animated.View
                                    key={i}
                                    entering={FadeInDown.delay(i * 100)}
                                    style={styles.featureItem}
                                >
                                    <CheckCircle2 size={20} color={pack.color} />
                                    <Text style={styles.featureText}>{feature}</Text>
                                </Animated.View>
                            ))}
                        </View>

                        <InkStampButton
                            title={isUnlocked ? "Enter Pack" : "GET PRO ACCESS"}
                            onPress={() => {
                                if (isUnlocked) {
                                    // Navigate to home and pass the pack title as a pre-fill goal
                                    router.replace({
                                        pathname: "/(tabs)",
                                        params: { prefill: pack.title }
                                    } as any);
                                } else {
                                    router.push("/paywall" as any);
                                }
                            }}
                            color={pack.color}
                            style={styles.actionButton}
                        />

                        {!isUnlocked && (
                            <Text style={styles.footerNote}>
                                Requires Jetpacks Pro Subscription
                            </Text>
                        )}
                    </Animated.View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFDF5',
    },
    heroImage: {
        width: '100%',
        height: 350,
        position: 'absolute',
        top: 0,
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 350,
        backgroundColor: 'rgba(30,58,138,0.3)',
    },
    safeArea: {
        flex: 1,
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 20,
        zIndex: 10,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollContent: {
        paddingTop: 280,
    },
    contentCard: {
        backgroundColor: '#FFFDF5',
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        minHeight: 500,
        padding: 30,
        borderWidth: 3,
        borderColor: '#1E3A8A',
        position: 'relative',
    },
    notch: {
        position: 'absolute',
        width: 30,
        height: 30,
        backgroundColor: '#EFE1CE', // Background of the app to simulate notch
        top: -15,
        transform: [{ rotate: '45deg' }],
        zIndex: 5,
    },
    notchLeft: {
        left: -15,
    },
    notchRight: {
        right: -15,
    },
    subtitle: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 24,
        color: '#E76F51',
        marginBottom: 4,
    },
    title: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 48,
        color: '#1E3A8A',
        lineHeight: 44,
        marginBottom: 16,
    },
    priceBadge: {
        alignSelf: 'flex-start',
        borderWidth: 2,
        borderColor: '#1E3A8A',
        paddingHorizontal: 8,
        paddingVertical: 2,
        marginBottom: 24,
    },
    priceText: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 18,
        color: '#1E3A8A',
    },
    description: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 18,
        color: '#666',
        lineHeight: 26,
        marginBottom: 32,
        paddingLeft: 16,
        borderLeftWidth: 2,
        borderLeftColor: 'rgba(0,0,0,0.05)',
    },
    sectionHeader: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 24,
        color: '#1E3A8A',
        marginBottom: 16,
        letterSpacing: 1,
    },
    featureList: {
        marginBottom: 40,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        backgroundColor: 'rgba(0,0,0,0.02)',
        padding: 12,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    featureText: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 18,
        color: '#333',
        marginLeft: 12,
        letterSpacing: 0.5,
    },
    actionButton: {
        width: '100%',
    },
    footerNote: {
        textAlign: 'center',
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 12,
        color: '#999',
        marginTop: 10,
        letterSpacing: 1,
    }
});
