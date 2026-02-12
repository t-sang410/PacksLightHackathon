import { useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Check } from "lucide-react-native";
import Confetti, { ConfettiRef } from "../../components/Confetti";
import { cn } from "../../lib/utils";

export default function DailyScreen() {
    const [actions, setActions] = useState<string[]>([]);
    const [completed, setCompleted] = useState<Set<number>>(new Set());
    const confettiRef = useRef<ConfettiRef>(null);

    useEffect(() => {
        const loadPlan = async () => {
            const saved = await AsyncStorage.getItem("shipyard_plan");
            if (saved) {
                const data = JSON.parse(saved);
                if (data.plan && data.plan.micro_actions) {
                    setActions(data.plan.micro_actions);
                }
            }
        };
        loadPlan();
    }, []);

    const toggleAction = (index: number) => {
        if (completed.has(index)) {
            const next = new Set(completed);
            next.delete(index);
            setCompleted(next);
        } else {
            const next = new Set(completed);
            next.add(index);
            setCompleted(next);
            confettiRef.current?.explode();
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background pt-8 pb-20">
            <Confetti ref={confettiRef} />
            <View className="flex-1 p-4 items-center">
                <Text className="text-4xl font-display text-primary mb-2 uppercase tracking-wide text-center">Daily Actions</Text>
                <Text className="text-gray-600 mb-8 font-body text-sm text-center">Small steps. Big delusion.</Text>

                {actions.length === 0 ? (
                    <View className="p-8 border-2 border-dashed border-primary/30 rounded w-full items-center">
                        <Text className="font-body text-gray-500">No plan generated yet. Head to "The Hub" to start!</Text>
                    </View>
                ) : (
                    <ScrollView className="w-full max-w-sm space-y-4">
                        {actions.map((action, i) => (
                            <TouchableOpacity
                                key={i}
                                onPress={() => toggleAction(i)}
                                className={cn(
                                    "w-full p-4 rounded border-2 flex-row items-center gap-4 bg-white shadow-sm mb-4",
                                    completed.has(i)
                                        ? "bg-primary/5 border-primary/20 opacity-70"
                                        : "bg-white border-primary/50"
                                )}
                            >
                                <View className={cn(
                                    "w-8 h-8 rounded-full border-2 items-center justify-center",
                                    completed.has(i) ? "bg-accent border-accent" : "border-primary/50"
                                )}>
                                    {completed.has(i) && <Check size={16} color="white" />}
                                </View>
                                <Text className={cn(
                                    "font-body flex-1 text-base text-text",
                                    completed.has(i) && "line-through text-gray-500"
                                )}>
                                    {action}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                )}
            </View>
        </SafeAreaView>
    );
}
