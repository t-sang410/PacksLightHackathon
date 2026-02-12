import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useRevenueCat } from '../components/RevenueCatProvider';
import InkStampButton from '../components/InkStampButton';
import { Globe, ShieldCheck, Zap } from 'lucide-react-native';
import Animated, { FadeInDown, SlideInUp } from 'react-native-reanimated';

export default function PaywallScreen() {
    const router = useRouter();
    const { isPro, offerings, purchasePackage, restorePermissions } = useRevenueCat();
    const [loading, setLoading] = useState(false);

    React.useEffect(() => {
        if (isPro) {
            router.back();
        }
    }, [isPro]);

    const handlePurchase = async (pkg: any) => {
        setLoading(true);
        const success = await purchasePackage(pkg);
        setLoading(false);

        if (success) {
            Alert.alert("Welcome Aboard!", "Your Pro status is now active.");
            router.back();
        } else {
            // If purchasePackage returns false, it means either:
            // 1. User cancelled (handled silently in purchasePackage)
            // 2. Error occurred (handled with Alert in purchasePackage)
            // 3. Success, but entitlement wasn't detected (Mismatch)
            console.log("Purchase flow finished, but entitlement not detected.");
            // We don't show another alert here because purchasePackage handles non-cancelled errors.
        }
    };

    const handleRestore = async () => {
        setLoading(true);
        await restorePermissions();
        setLoading(false);
    };

    const availablePackages = offerings?.availablePackages || [];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Animated.View entering={SlideInUp.springify()} style={styles.boardingPass}>
                    <View style={styles.passHeader}>
                        <Text style={styles.passHeaderText}>BOARDING PASS</Text>
                        <Text style={styles.passId}>PRO-ACCESS-2026</Text>
                    </View>

                    <View style={styles.passBody}>
                        <Text style={styles.headline}>UNLOCK THE FULL HORIZON</Text>

                        <View style={styles.featureRow}>
                            <Globe size={24} color="#1E3A8A" />
                            <Text style={styles.featureText}>Global Access to All Packs</Text>
                        </View>
                        <View style={styles.featureRow}>
                            <Zap size={24} color="#1E3A8A" />
                            <Text style={styles.featureText}>Premium Travel Planning</Text>
                        </View>
                        <View style={styles.featureRow}>
                            <ShieldCheck size={24} color="#1E3A8A" />
                            <Text style={styles.featureText}>Priority Support & Future Updates</Text>
                        </View>

                        <Text style={styles.selectText}>CHOOSE YOUR TICKET</Text>

                        {availablePackages.map((pkg, index) => (
                            <TouchableOpacity
                                key={pkg.identifier}
                                style={styles.packageCard}
                                onPress={() => handlePurchase(pkg)}
                            >
                                <View>
                                    <Text style={styles.packageTitle}>{pkg.product.title.replace(' (Jetpacks)', '')}</Text>
                                    <Text style={styles.packagePrice}>{pkg.product.priceString}</Text>
                                </View>
                                <View style={styles.stampSmall}>
                                    <Text style={styles.stampSmallText}>SELECT</Text>
                                </View>
                            </TouchableOpacity>
                        ))}

                        {availablePackages.length === 0 && (
                            <View style={styles.stubContainer}>
                                <Text style={styles.stubText}>Checking ticket availability...</Text>
                                <ActivityIndicator color="#1E3A8A" style={{ marginTop: 10 }} />
                            </View>
                        )}
                    </View>

                    <View style={styles.passFooter}>
                        <InkStampButton
                            title={loading ? "Stamping..." : "RESTORE ACCESS"}
                            onPress={handleRestore}
                            color="#1E3A8A"
                            style={styles.restoreBtn}
                        />
                        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
                            <Text style={styles.closeBtnText}>Return to Port</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFDF5',
    },
    scrollContent: {
        padding: 20,
        paddingTop: 40,
    },
    boardingPass: {
        backgroundColor: '#FFFDF5',
        borderWidth: 4,
        borderColor: '#1E3A8A',
        borderRadius: 2,
        shadowColor: '#000',
        shadowOffset: { width: 10, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
    },
    passHeader: {
        backgroundColor: '#1E3A8A',
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    passHeaderText: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 24,
        color: '#FFFDF5',
        letterSpacing: 2,
    },
    passId: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
    },
    passBody: {
        padding: 24,
    },
    headline: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 32,
        color: '#1E3A8A',
        textAlign: 'center',
        marginBottom: 32,
        borderBottomWidth: 2,
        borderBottomColor: 'rgba(30,58,138,0.1)',
        paddingBottom: 10,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 12,
    },
    featureText: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 18,
        color: '#333',
        letterSpacing: 0.5,
    },
    selectText: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 22,
        color: '#E76F51',
        textAlign: 'center',
        marginVertical: 24,
    },
    packageCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#1E3A8A',
        padding: 16,
        marginBottom: 16,
        backgroundColor: 'rgba(30,58,138,0.02)',
    },
    packageTitle: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 20,
        color: '#1E3A8A',
    },
    packagePrice: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 16,
        color: '#E76F51',
    },
    stampSmall: {
        borderWidth: 2,
        borderColor: '#E76F51',
        paddingHorizontal: 8,
        paddingVertical: 2,
        transform: [{ rotate: '-3deg' }],
    },
    stampSmallText: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 14,
        color: '#E76F51',
    },
    stubContainer: {
        alignItems: 'center',
        paddingVertical: 20,
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: 'rgba(30,58,138,0.2)',
    },
    stubText: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 16,
        color: '#999',
    },
    passFooter: {
        padding: 24,
        paddingTop: 0,
        alignItems: 'center',
    },
    restoreBtn: {
        width: '100%',
        marginBottom: 20,
    },
    closeBtn: {
        padding: 10,
    },
    closeBtnText: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 16,
        color: 'rgba(30,58,138,0.4)',
        letterSpacing: 1,
    }
});
