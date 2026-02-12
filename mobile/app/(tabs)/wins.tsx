import { View, Text, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Trophy, Star, MapPin } from "lucide-react-native";
import Animated, { FadeInDown, FadeIn, SlideInUp } from "react-native-reanimated";
import { useEffect, useState, useCallback } from "react";
import { getStreak } from "../../utils/streak";
import { useFocusEffect } from "expo-router";

export default function WinsScreen() {
    const [streak, setStreak] = useState(0);

    useFocusEffect(
        useCallback(() => {
            getStreak().then(setStreak);
        }, [])
    );

    const badges = [
        { icon: MapPin, label: "Italy Dreamer", color: "#15803d", rotation: "-6deg" },
        { icon: Star, label: "7 Day Streak", color: "#C0392B", rotation: "3deg" },
        { icon: Trophy, label: "First Step", color: "#1E3A8A", rotation: "-2deg" },
        { icon: MapPin, label: "Paris Bound", color: "#db2777", rotation: "4deg" },
    ];

    return (
        <SafeAreaView className="flex-1">
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Animated.Text
                    entering={FadeInDown.duration(800)}
                    style={styles.header}
                >
                    PASSPORT CONTROL
                </Animated.Text>

                <Animated.View
                    entering={FadeIn.delay(300)}
                    style={styles.scoreContainer}
                >
                    <View style={styles.stampHeader}>
                        <Text style={styles.stampLabel}>OFFICIAL SCORE</Text>
                    </View>
                    <Text style={styles.scoreValue}>850</Text>
                    <Text style={styles.scoreUnit}>Diligence Points</Text>
                </Animated.View>

                <Animated.View
                    entering={FadeInDown.delay(500)}
                    style={styles.statsRow}
                >
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>STREAK</Text>
                        <Text style={styles.statValue}>{streak} DAYS</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>ACTIONS</Text>
                        <Text style={styles.statValue}>42</Text>
                    </View>
                </Animated.View>

                <Text style={styles.sectionTitle}>PASSPORT STAMPS</Text>

                <View style={styles.stampsGrid}>
                    {badges.map((badge, i) => (
                        <Animated.View
                            key={i}
                            entering={FadeInDown.delay(700 + (i * 100)).springify()}
                            style={[styles.stampWrapper, { transform: [{ rotate: badge.rotation }] }]}
                        >
                            <View style={[styles.stampCircle, { borderColor: badge.color }]}>
                                <badge.icon size={36} color={badge.color} />
                            </View>
                            <Text style={[styles.stampText, { color: badge.color }]}>
                                {badge.label}
                            </Text>
                        </Animated.View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        padding: 24,
        alignItems: 'center',
    },
    header: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 64,
        color: '#1E3A8A',
        textAlign: 'center',
        marginBottom: 40,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 1,
    },
    scoreContainer: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: '#FFFDF5',
        borderWidth: 4,
        borderColor: '#1E3A8A',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
        position: 'relative',
    },
    stampHeader: {
        position: 'absolute',
        top: -10,
        backgroundColor: '#1E3A8A',
        paddingHorizontal: 10,
        paddingVertical: 2,
    },
    stampLabel: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 14,
        color: '#FFFDF5',
    },
    scoreValue: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 80,
        color: '#1E3A8A',
        lineHeight: 80,
    },
    scoreUnit: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 20,
        color: '#1E3A8A',
        marginTop: -5,
    },
    statsRow: {
        width: '100%',
        backgroundColor: '#FFFDF5',
        borderWidth: 3,
        borderColor: '#1E3A8A',
        flexDirection: 'row',
        padding: 20,
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    statDivider: {
        width: 2,
        backgroundColor: 'rgba(30,58,138,0.1)',
        height: '100%',
    },
    statLabel: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 16,
        color: 'rgba(30,58,138,0.6)',
        marginBottom: 4,
    },
    statValue: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 32,
        color: '#E76F51',
    },
    sectionTitle: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 32,
        color: '#1E3A8A',
        alignSelf: 'flex-start',
        marginBottom: 24,
    },
    stampsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 20,
        justifyContent: 'space-between',
        width: '100%',
        paddingBottom: 100,
    },
    stampWrapper: {
        width: '45%',
        alignItems: 'center',
        marginBottom: 20,
    },
    stampCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        borderWidth: 4,
        borderStyle: 'solid',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFDF5',
        marginBottom: 8,
    },
    stampText: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 18,
        textAlign: 'center',
    }
});
