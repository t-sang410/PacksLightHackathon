
import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import CustomerCenter from 'react-native-purchases-ui';
import { Stack } from 'expo-router';

export default function CustomerCenterScreen() {
    return (
        <View style={styles.container}>
            <Stack.Screen options={{
                title: 'Manage Subscription',
                headerShown: true,
                headerBackTitle: 'Back'
            }} />
            <CustomerCenter />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
