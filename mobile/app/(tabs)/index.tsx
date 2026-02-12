import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HubCore from "../../components/Hub/HubCore";
import Animated, { FadeInUp } from "react-native-reanimated";

export default function HomeScreen() {
    return (
        <SafeAreaView className="flex-1">
            <View className="flex-1 px-6 pt-12">
                <Animated.View entering={FadeInUp.duration(800)}>
                    <Text style={styles.header}>
                        THE SHIPYARD
                    </Text>
                    <Text style={styles.subheader}>
                        Design Your Destiny
                    </Text>
                </Animated.View>

                <View className="flex-1">
                    <HubCore />
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 80,
        lineHeight: 70,
        color: '#1E3A8A',
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 3, height: 3 },
        textShadowRadius: 1,
        marginBottom: 4,
    },
    subheader: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 32,
        color: '#E76F51',
        textAlign: 'center',
        marginBottom: 40,
        transform: [{ rotate: '-2deg' }],
    }
});
