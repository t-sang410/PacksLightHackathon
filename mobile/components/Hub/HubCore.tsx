import { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import GoalInput from "./GoalInput";
import ContextForm from "./ContextForm";
import Animated, { FadeIn, FadeOut, SlideInUp } from "react-native-reanimated";
import { updateStreak } from "../../utils/streak";
import LottieView from 'lottie-react-native';

import { useLocalSearchParams } from "expo-router";

type HubState = "INPUT" | "CONTEXT" | "GENERATING" | "DASHBOARD";

const API_URL = "http://localhost:8000";

export default function HubCore() {
    const { prefill } = useLocalSearchParams();
    const [state, setState] = useState<HubState>("INPUT");
    const [goal, setGoal] = useState("");
    const [plan, setPlan] = useState<any>(null);

    useEffect(() => {
        if (prefill) {
            console.log("Pre-filling Hub with pack:", prefill);
            setGoal(prefill as string);
            // Optional: Auto-advance to context if you want it to be even faster
            // setState("CONTEXT"); 
        }
    }, [prefill]);

    const handleGoalSubmit = (g: string) => {
        setGoal(g);
        setState("CONTEXT");
    };

    const handleContextSubmit = async (context: string) => {
        setState("GENERATING");

        // Anticipation Delay (2s)
        const startTime = Date.now();

        try {
            const res = await fetch(`${API_URL}/generate-plan`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ goal, context }),
            });
            const data = await res.json();

            // Ensure at least 2 seconds passed
            const elapsed = Date.now() - startTime;
            if (elapsed < 2000) {
                await new Promise(resolve => setTimeout(resolve, 2000 - elapsed));
            }

            setPlan(data);
            await AsyncStorage.setItem("shipyard_plan", JSON.stringify(data));
            await updateStreak();
            setState("DASHBOARD");
        } catch (e) {
            console.error("Failed to generate", e);
            setState("INPUT");
            alert("Failed to connect to backend. Make sure the server is running!");
        }
    };

    return (
        <View style={styles.container}>
            {state === "INPUT" && (
                <GoalInput onSubmit={handleGoalSubmit} />
            )}

            {state === "CONTEXT" && (
                <ContextForm
                    goal={goal}
                    onSubmit={handleContextSubmit}
                    onBack={() => setState("INPUT")}
                />
            )}

            {state === "GENERATING" && (
                <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.loadingContainer}>
                    <LottieView
                        // Using a remote cinematic plane takeoff URL
                        source={{ uri: 'https://assets5.lottiefiles.com/packages/lf20_S69rZ0.json' }}
                        autoPlay
                        loop
                        style={styles.lottie}
                    />
                    <Text style={styles.loadingText}>
                        Designing Your Journey...
                    </Text>
                </Animated.View>
            )}

            {state === "DASHBOARD" && plan && (
                <Animated.View entering={SlideInUp.springify()} style={styles.dashboard}>
                    <View style={styles.stampHeader}>
                        <Text style={styles.stampLabel}>APPROVED PLAN</Text>
                    </View>

                    <Text style={styles.planTitle}>Destined For: {plan.goal}</Text>

                    <ScrollView style={styles.planContent}>
                        <Text style={styles.planBody}>
                            {plan.plan.timeline[0]?.phase || "Your journey begins now."}
                        </Text>
                    </ScrollView>

                    <TouchableOpacity
                        onPress={() => setState("INPUT")}
                        style={styles.resetButton}
                    >
                        <Text style={styles.resetText}>Start New Request</Text>
                    </TouchableOpacity>
                </Animated.View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    lottie: {
        width: 300,
        height: 300,
    },
    loadingText: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 32,
        color: '#1E3A8A',
        marginTop: -40,
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    dashboard: {
        width: '90%',
        maxWidth: 400,
        backgroundColor: '#FFFDF5',
        padding: 24,
        borderWidth: 3,
        borderColor: '#1E3A8A',
        shadowColor: '#000',
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 0,
    },
    stampHeader: {
        position: 'absolute',
        top: -15,
        right: -10,
        backgroundColor: '#C0392B',
        paddingHorizontal: 12,
        paddingVertical: 4,
        transform: [{ rotate: '5deg' }],
        borderWidth: 2,
        borderColor: '#FFFDF5',
    },
    stampLabel: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 18,
        color: '#FFFDF5',
        letterSpacing: 1,
    },
    planTitle: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 28,
        color: '#1E3A8A',
        marginBottom: 16,
        textTransform: 'uppercase',
    },
    planContent: {
        maxHeight: 200,
        marginBottom: 20,
        borderLeftWidth: 3,
        borderLeftColor: 'rgba(30,58,138,0.1)',
        paddingLeft: 16,
    },
    planBody: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 20,
        color: '#333',
        lineHeight: 28,
    },
    resetButton: {
        marginTop: 10,
        alignSelf: 'center',
    },
    resetText: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 18,
        color: '#E76F51',
        textDecorationLine: 'underline',
        textTransform: 'uppercase',
    }
});
