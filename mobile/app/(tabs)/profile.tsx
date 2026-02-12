import { useState, useEffect } from "react";
import { View, Text, Switch, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BadgeCheck, LogOut, Moon, Plane, User } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function ProfileScreen() {
    const [vacationMode, setVacationMode] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const savedMode = await AsyncStorage.getItem("vacation_mode");
            if (savedMode !== null) {
                setVacationMode(JSON.parse(savedMode));
            }
        } catch (e) {
            console.error("Failed to load settings", e);
        }
    };

    const toggleVacationMode = async (value: boolean) => {
        setVacationMode(value);
        try {
            await AsyncStorage.setItem("vacation_mode", JSON.stringify(value));
        } catch (e) {
            console.error("Failed to save settings", e);
        }
    };

    return (
        <SafeAreaView className="flex-1">
            <View style={styles.scrollContent}>
                <Animated.View
                    entering={FadeInDown.duration(800)}
                    style={styles.avatarContainer}
                >
                    <View style={styles.avatar}>
                        <User size={64} color="#1E3A8A" />
                    </View>
                    <Text style={styles.name}>Traveler Jane</Text>
                    <Text style={styles.level}>Level 5 Explorer</Text>
                </Animated.View>

                <View style={styles.settingsGrid}>
                    <View style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Plane size={24} color="#1E3A8A" />
                            <Text style={styles.settingLabel}>Vacation Mode</Text>
                        </View>
                        <Switch
                            value={vacationMode}
                            onValueChange={toggleVacationMode}
                            trackColor={{ false: "#d1d5db", true: "#E76F51" }}
                            thumbColor="#ffffff"
                        />
                    </View>

                    <TouchableOpacity style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <BadgeCheck size={24} color="#1E3A8A" />
                            <Text style={styles.settingLabel}>Manage Subscription</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Moon size={24} color="#1E3A8A" />
                            <Text style={styles.settingLabel}>Vintage Mode (On)</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.settingItem, styles.logoutItem]}>
                        <View style={styles.settingInfo}>
                            <LogOut size={24} color="#C0392B" />
                            <Text style={[styles.settingLabel, { color: '#C0392B' }]}>Log Out</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                <Text style={styles.footerVersion}>Jetpacks v1.0.4 - Lithograph Edition</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        padding: 24,
        alignItems: 'center',
    },
    avatarContainer: {
        alignItems: 'center',
        marginBottom: 40,
        marginTop: 20,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#FFFDF5',
        borderWidth: 4,
        borderStyle: 'dashed',
        borderColor: '#1E3A8A',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
    },
    name: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 42,
        color: '#1E3A8A',
        textTransform: 'uppercase',
    },
    level: {
        fontFamily: 'Satisfy_400Regular',
        fontSize: 20,
        color: '#E76F51',
    },
    settingsGrid: {
        width: '100%',
        backgroundColor: '#FFFDF5',
        borderWidth: 3,
        borderColor: '#1E3A8A',
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        borderBottomWidth: 2,
        borderBottomColor: 'rgba(30,58,138,0.1)',
        borderStyle: 'dashed',
    },
    settingInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    settingLabel: {
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 22,
        color: '#1E3A8A',
        letterSpacing: 1,
    },
    logoutItem: {
        borderBottomWidth: 0,
    },
    footerVersion: {
        marginTop: 40,
        fontFamily: 'BebasNeue_400Regular',
        fontSize: 14,
        color: 'rgba(30,58,138,0.4)',
        letterSpacing: 1,
    }
});
