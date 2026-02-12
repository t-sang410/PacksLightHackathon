import { Tabs } from "expo-router";
import { Award, CalendarCheck, Map, ShoppingBag, User } from "lucide-react-native";
import { View } from "react-native";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: "#FDF6E3",
                    borderTopWidth: 2,
                    borderTopColor: "rgba(30,58,138,0.2)",
                    height: 80,
                    paddingBottom: 20,
                },
                tabBarActiveTintColor: "#1E3A8A",
                tabBarInactiveTintColor: "#9CA3AF",
                tabBarLabelStyle: {
                    fontFamily: "BebasNeue_400Regular",
                    fontSize: 12,
                    letterSpacing: 1,
                },
            }}
        >
            <Tabs.Screen
                name="wins"
                options={{
                    title: "Wins",
                    tabBarIcon: ({ color }) => <Award size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="daily"
                options={{
                    title: "Daily",
                    tabBarIcon: ({ color }) => <CalendarCheck size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="index"
                options={{
                    title: "",
                    tabBarIcon: ({ focused }) => (
                        <View className={`w-14 h-14 rounded-full -mt-8 items-center justify-center border-4 border-[#FDF6E3] ${focused ? "bg-primary" : "bg-primary/90"} shadow-lg`}>
                            <Map size={28} color="#FDF6E3" />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="packs"
                options={{
                    title: "Packs",
                    tabBarIcon: ({ color }) => <ShoppingBag size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color }) => <User size={24} color={color} />,
                }}
            />
        </Tabs>
    );
}
