import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import Animated, {
    FadeInDown,
    FadeOutUp,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withTiming,
    withSpring
} from "react-native-reanimated";
import InkStampButton from "../InkStampButton";

interface GoalInputProps {
    onSubmit: (goal: string) => void;
}

export default function GoalInput({ onSubmit }: GoalInputProps) {
    const [goal, setGoal] = useState("");
    const shakeOffset = useSharedValue(0);

    const animatedShake = useAnimatedStyle(() => ({
        transform: [{ translateX: shakeOffset.value }],
    }));

    const handleSubmit = () => {
        if (goal.trim()) {
            onSubmit(goal);
        } else {
            // Shake UI on empty input
            shakeOffset.value = withSequence(
                withTiming(-10, { duration: 50 }),
                withTiming(10, { duration: 50 }),
                withTiming(-10, { duration: 50 }),
                withTiming(10, { duration: 50 }),
                withTiming(0, { duration: 50 })
            );
        }
    };

    return (
        <Animated.View
            entering={FadeInDown.springify()}
            exiting={FadeOutUp}
            style={[styles.container, animatedShake]}
        >
            {/* Luggage Tag Hole Punch */}
            <View style={styles.holeContainer}>
                <View style={styles.hole} />
            </View>

            <Text style={styles.title}>Where to?</Text>
            <Text style={styles.subtitle}>
                Enter a "delusional" goal. We'll make it real.
            </Text>

            <View style={styles.inputContainer}>
                <TextInput
                    value={goal}
                    onChangeText={setGoal}
                    placeholder="e.g. Move to Positano..."
                    style={styles.input}
                    placeholderTextColor="#9CA3AF"
                />

                <InkStampButton
                    title="Start Request"
                    onPress={handleSubmit}
                    color="#1E3A8A"
                    style={{ marginTop: 10 }}
                />
            </View>

            {/* Chamfered Corners */}
            <View style={[styles.chamfer, styles.topLeft]} />
            <View style={[styles.chamfer, styles.topRight]} />
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '90%',
        maxWidth: 400,
        backgroundColor: '#FFFDF5',
        padding: 30,
        borderWidth: 3,
        borderColor: '#1E3A8A',
        position: 'relative',
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 5,
        overflow: 'hidden',
    },
    title: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 56,
        color: '#1E3A8A',
        textTransform: 'uppercase',
        lineHeight: 56,
        marginBottom: 4,
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 1,
    },
    subtitle: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 24,
        color: '#E76F51',
        marginBottom: 24,
    },
    inputContainer: {
        width: '100%',
    },
    input: {
        width: '100%',
        padding: 16,
        backgroundColor: '#FDF6E3',
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: 'rgba(30,58,138,0.3)',
        borderRadius: 8,
        fontSize: 18,
        fontFamily: 'BebasNeue_400Regular',
        marginBottom: 10,
    },
    holeContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    hole: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#FFFDF5',
        borderWidth: 2,
        borderColor: '#000',
    },
    chamfer: {
        position: 'absolute',
        width: 40,
        height: 40,
        backgroundColor: '#EFE1CE',
        transform: [{ rotate: '45deg' }],
        zIndex: 5,
    },
    topLeft: {
        top: -20,
        left: -20,
    },
    topRight: {
        top: -20,
        right: -20,
        transform: [{ rotate: '-45deg' }],
    }
});
