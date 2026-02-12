import React from 'react';
import { Pressable, Text, View, StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, FadeInUp } from 'react-native-reanimated';
import { Image } from 'expo-image';

interface CardProps {
    title: string;
    subtitle?: string;
    image: any; // source
    onPress?: () => void;
    style?: StyleProp<ViewStyle>;
    delay?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Card = ({ title, subtitle, image, onPress, style, delay = 0 }: CardProps) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
        scale.value = withSpring(0.95);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    return (
        <Animated.View
            entering={FadeInUp.delay(delay).springify()}
            style={[style]}
            className="mb-4"
        >
            <AnimatedPressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={[animatedStyle, { overflow: 'hidden', borderRadius: 12, backgroundColor: '#FFFDF5' }]}
                className="shadow-sm border-4 border-white"
            >
                <Image
                    source={image}
                    style={{ width: '100%', height: 200 }}
                    contentFit="cover"
                />
                <View className="absolute inset-0 bg-black/20" />
                <View className="absolute bottom-0 w-full p-4">
                    <Text className="text-white font-[Anton_400Regular] text-4xl mb-0 shadow-sm leading-tight tracking-wider">
                        {title}
                    </Text>
                    {subtitle && (
                        <Text className="text-white font-[Satisfy_400Regular] text-2xl shadow-sm -mt-2 opacity-90">
                            {subtitle}
                        </Text>
                    )}
                </View>
            </AnimatedPressable>
        </Animated.View>
    );
};
