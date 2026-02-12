import { View, Text, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useRevenueCat } from "../../components/RevenueCatProvider";
import VintageCard from "../../components/VintageCard";
import Animated, { FadeInUp } from "react-native-reanimated";

export default function PacksScreen() {
    const router = useRouter();
    const { isPro } = useRevenueCat();

    const packs: any[] = [
        {
            title: "Soft Reset Month",
            subtitle: "30 Day Challenge",
            image: require("../../assets/images/soft-reset-bg.png"),
            isPremium: false,
            id: "soft-reset",
            color: "#0d9488"
        },
        {
            title: "Dream Trip to Reality",
            subtitle: "Manifest Your Travel",
            image: require("../../assets/images/dream-trip-bg.png"),
            isPremium: true,
            id: "dream-trip",
            color: "#1E3A8A"
        },
        {
            title: "Main Character Energy",
            subtitle: "Live Boldly",
            image: require("../../assets/images/main-character-bg.png"),
            isPremium: true,
            id: "main-character",
            color: "#C0392B"
        },
        {
            title: "Career Upgrade",
            subtitle: "Level Up Work",
            image: require("../../assets/images/dream-trip-bg.png"),
            isPremium: true,
            id: "career-upgrade",
            color: "#E76F51"
        },
    ];

    const handlePress = (pack: any) => {
        console.log("Exploring pack:", pack.id);
        router.push(`/pack-details/${pack.id}` as any);
    };

    return (
        <SafeAreaView className="flex-1">
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Animated.Text
                    entering={FadeInUp.duration(600)}
                    style={styles.header}
                >
                    PREMIUM PACKS
                </Animated.Text>

                <View style={styles.list}>
                    {packs.map((pack, i) => (
                        <VintageCard
                            key={pack.id}
                            index={i}
                            title={pack.title}
                            subtitle={pack.subtitle}
                            image={pack.image}
                            color={pack.color}
                            onPress={() => handlePress(pack)}
                        />
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        padding: 24,
        paddingBottom: 100,
    },
    header: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 56,
        color: '#1E3A8A',
        textAlign: 'center',
        marginBottom: 32,
    },
    list: {
        width: '100%',
    }
});
