import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withSequence,
    withTiming
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

interface InkStampButtonProps {
    title: string;
    onPress?: () => void;
    color?: string;
    style?: ViewStyle;
    disabled?: boolean;
}

const InkStampButton: React.FC<InkStampButtonProps> = ({ title, onPress, color = '#E76F51', style, disabled }) => {
    const scale = useSharedValue(1);
    const rotation = useSharedValue(-2);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { scale: scale.value },
            { rotate: `${rotation.value}deg` }
        ],
    }));

    const handlePress = () => {
        if (disabled) return;

        // "Stamp Slam" Animation
        scale.value = withSequence(
            withSpring(1.15),
            withSpring(0.95),
            withSpring(1)
        );

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        onPress?.();
    };

    return (
        <Animated.View style={[styles.container, animatedStyle, style]}>
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={handlePress}
                disabled={disabled}
                style={[
                    styles.button,
                    { borderColor: color, opacity: disabled ? 0.5 : 1 }
                ]}
            >
                <Text style={[styles.text, { color }]}>{title}</Text>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        marginVertical: 10,
    },
    button: {
        borderWidth: 4,
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 2,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderStyle: 'solid',
    },
    text: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 28,
        letterSpacing: 2,
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 1,
    }
});

export default InkStampButton;
