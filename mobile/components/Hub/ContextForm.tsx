import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import Animated, { FadeInRight, FadeOutLeft } from "react-native-reanimated";
import { ArrowLeft } from "lucide-react-native";
import InkStampButton from "../InkStampButton";

interface ContextFormProps {
    onSubmit: (context: string) => void;
    onBack: () => void;
    goal: string;
}

export default function ContextForm({ onSubmit, onBack, goal }: ContextFormProps) {
    const [budget, setBudget] = useState("");
    const [hours, setHours] = useState("");

    const handleSubmit = () => {
        onSubmit(`Budget: ${budget}, Hours/Week: ${hours}`);
    };

    return (
        <Animated.View
            entering={FadeInRight.springify()}
            exiting={FadeOutLeft}
            style={styles.container}
        >
            {/* Luggage Tag Hole Punch */}
            <View style={styles.holeContainer}>
                <View style={styles.hole} />
            </View>

            <TouchableOpacity
                onPress={onBack}
                style={styles.backButton}
            >
                <ArrowLeft size={24} color="#1E3A8A" />
            </TouchableOpacity>

            <Text style={styles.title}>Details for:</Text>
            <Text style={styles.goalText} numberOfLines={1}>"{goal}"</Text>

            <View style={styles.form}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Budget (Approx)</Text>
                    <TextInput
                        value={budget}
                        onChangeText={setBudget}
                        placeholder="$5000 / $200/mo"
                        style={styles.input}
                        placeholderTextColor="#9CA3AF"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Time Available</Text>
                    <TextInput
                        value={hours}
                        onChangeText={setHours}
                        placeholder="5 hours/week"
                        style={styles.input}
                        placeholderTextColor="#9CA3AF"
                    />
                </View>

                <View style={styles.buttonRow}>
                    <InkStampButton
                        title="Skip"
                        onPress={() => onSubmit("Skipped context")}
                        color="#666"
                        style={{ flex: 1 }}
                    />
                    <View style={{ width: 10 }} />
                    <InkStampButton
                        title="Plan It"
                        onPress={handleSubmit}
                        color="#1E3A8A"
                        style={{ flex: 1 }}
                    />
                </View>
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
        borderColor: '#E76F51', // Terracotta border for contrast
        position: 'relative',
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 5,
        overflow: 'hidden',
    },
    backButton: {
        marginTop: 10,
        marginBottom: 10,
        opacity: 0.6,
    },
    title: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 32,
        color: '#1E3A8A',
        textTransform: 'uppercase',
    },
    goalText: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 28,
        color: '#1E3A8A',
        marginBottom: 24,
    },
    form: {
        width: '100%',
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 18,
        color: 'rgba(30,58,138,0.6)',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    input: {
        width: '100%',
        padding: 14,
        backgroundColor: '#FDF6E3',
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: 'rgba(30,58,138,0.3)',
        borderRadius: 8,
        fontSize: 16,
        fontFamily: 'BebasNeue_400Regular',
    },
    buttonRow: {
        flexDirection: 'row',
        marginTop: 10,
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
