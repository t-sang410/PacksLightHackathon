import AsyncStorage from "@react-native-async-storage/async-storage";

const STREAK_KEY = "shipyard_streak";
const LAST_DATE_KEY = "shipyard_last_active_date";

export const getStreak = async (): Promise<number> => {
    try {
        const streak = await AsyncStorage.getItem(STREAK_KEY);
        return streak ? parseInt(streak, 10) : 0;
    } catch {
        return 0;
    }
};

export const updateStreak = async () => {
    try {
        const today = new Date().toISOString().split("T")[0];
        const lastDate = await AsyncStorage.getItem(LAST_DATE_KEY);
        const currentStreakStr = await AsyncStorage.getItem(STREAK_KEY);
        let currentStreak = currentStreakStr ? parseInt(currentStreakStr, 10) : 0;

        if (lastDate === today) {
            return currentStreak; // Already updated today
        }

        if (lastDate) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split("T")[0];

            if (lastDate === yesterdayStr) {
                currentStreak += 1;
            } else {
                currentStreak = 1; // Broken streak
            }
        } else {
            currentStreak = 1; // First day
        }

        await AsyncStorage.setItem(STREAK_KEY, currentStreak.toString());
        await AsyncStorage.setItem(LAST_DATE_KEY, today);
        return currentStreak;
    } catch (e) {
        console.error("Failed to update streak", e);
        return 0;
    }
};
