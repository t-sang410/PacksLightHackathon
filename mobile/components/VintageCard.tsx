import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Image } from 'expo-image';

interface VintageCardProps {
    title: string;
    subtitle?: string;
    image?: any;
    color?: string;
    onPress?: () => void;
    index?: number;
    style?: ViewStyle;
}

const VintageCard: React.FC<VintageCardProps> = ({ title, subtitle, image, color = '#1E3A8A', onPress, index = 0, style }) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => { scale.value = withSpring(0.97); };
    const handlePressOut = () => { scale.value = withSpring(1); };

    return (
        <Animated.View
            entering={FadeInDown.delay(index * 100).springify()}
            style={[styles.container, animatedStyle, style]}
        >
            <TouchableOpacity
                activeOpacity={1}
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={[styles.content, { borderColor: color }]}
            >
                {/* Hole Punch */}
                <View style={styles.holePunchContainer}>
                    <View style={styles.hole} />
                </View>

                {/* Main Content */}
                <View style={styles.inner}>
                    {image && (
                        <Image
                            source={image}
                            style={styles.image}
                            contentFit="cover"
                        />
                    )}
                    <View style={styles.textOverlay}>
                        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                        <Text style={[styles.title, { color }]}>{title}</Text>
                    </View>
                </View>

                {/* Chamfered Corners (Pseudo) */}
                <View style={[styles.chamfer, styles.topLeft, { borderRightColor: color, borderBottomColor: color }]} />
                <View style={[styles.chamfer, styles.topRight, { borderLeftColor: color, borderBottomColor: color }]} />
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 20,
        backgroundColor: '#FFFDF5',
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
    },
    content: {
        borderWidth: 3,
        height: 200,
        position: 'relative',
        overflow: 'hidden',
    },
    inner: {
        flex: 1,
    },
    image: {
        flex: 1,
        opacity: 0.8,
    },
    textOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 12,
        backgroundColor: 'rgba(255,253,245,0.9)',
        borderTopWidth: 2,
        borderTopColor: 'rgba(0,0,0,0.05)',
    },
    title: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 32,
        textTransform: 'uppercase',
        lineHeight: 32,
    },
    subtitle: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 18,
        color: '#666',
        marginBottom: -4,
    },
    holePunchContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    hole: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: '#FFFDF5',
        borderWidth: 2,
        borderColor: '#000',
    },
    chamfer: {
        position: 'absolute',
        width: 30,
        height: 30,
        backgroundColor: 'transparent',
        borderWidth: 15,
        borderColor: 'transparent',
        zIndex: 5,
    },
    topLeft: {
        top: -15,
        left: -15,
        transform: [{ rotate: '45deg' }],
        backgroundColor: '#EFE1CE', // Needs to match parent bg roughly or be notched
    },
    topRight: {
        top: -15,
        right: -15,
        transform: [{ rotate: '-45deg' }],
        backgroundColor: '#EFE1CE',
    }
});

export default VintageCard;
