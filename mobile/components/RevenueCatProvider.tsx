import React, { createContext, useContext, useEffect, useState } from 'react';
import Purchases, { CustomerInfo, LOG_LEVEL, PurchasesOffering, PurchasesPackage } from 'react-native-purchases';
import { Platform, Alert } from 'react-native';

const API_KEY = 'test_qJakwhvljxQubOBEOlcckzdoQJf'; // YOUR REVENUECAT PUBLIC API KEY

interface RevenueCatContextType {
    isPro: boolean;
    customerInfo: CustomerInfo | null;
    offerings: PurchasesOffering | null;
    restorePermissions: () => Promise<void>;
    purchasePackage: (pack: PurchasesPackage) => Promise<boolean>;
}

const RevenueCatContext = createContext<RevenueCatContextType | undefined>(undefined);

export const RevenueCatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isPro, setIsPro] = useState(false);
    const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
    const [offerings, setOfferings] = useState<PurchasesOffering | null>(null);

    useEffect(() => {
        const init = async () => {
            Purchases.setLogLevel(LOG_LEVEL.DEBUG);
            if (Platform.OS === 'android') {
                await Purchases.configure({ apiKey: API_KEY });
            } else {
                await Purchases.configure({ apiKey: API_KEY });
            }

            try {
                const info = await Purchases.getCustomerInfo();
                setCustomerInfo(info);
                updateCustomerStatus(info);

                const currentOfferings = await Purchases.getOfferings();
                if (currentOfferings.current !== null) {
                    setOfferings(currentOfferings.current);
                }
            } catch (e) {
                console.error("Error initializing RevenueCat:", e);
            }
        };

        init();
    }, []);

    useEffect(() => {
        const customerInfoUpdated = (info: CustomerInfo) => {
            setCustomerInfo(info);
            updateCustomerStatus(info);
        };

        Purchases.addCustomerInfoUpdateListener(customerInfoUpdated);

        return () => {
            Purchases.removeCustomerInfoUpdateListener(customerInfoUpdated);
        };
    }, []);

    const updateCustomerStatus = (info: CustomerInfo) => {
        console.log("Active Entitlements:", Object.keys(info.entitlements.active));

        // Check for 'Premium' or 'pro' or any active entitlement to be helpful for debugging
        const isEntitled =
            info.entitlements.active['Premium'] !== undefined ||
            info.entitlements.active['pro'] !== undefined ||
            info.entitlements.active['Jetpacks Pro'] !== undefined;

        setIsPro(isEntitled);
    };

    const restorePermissions = async () => {
        try {
            const info = await Purchases.restorePurchases();
            setCustomerInfo(info);
            updateCustomerStatus(info);
            Alert.alert("Restore Successful", "Your access has been verified.");
        } catch (e) {
            console.error("Error restoring purchases:", e);
            Alert.alert("Restore Failed", "We couldn't find any active subscriptions.");
        }
    };

    const purchasePackage = async (pack: PurchasesPackage) => {
        try {
            const { customerInfo } = await Purchases.purchasePackage(pack);
            updateCustomerStatus(customerInfo);

            // Check if the user is now pro
            const isEntitled =
                customerInfo.entitlements.active['Premium'] !== undefined ||
                customerInfo.entitlements.active['pro'] !== undefined ||
                customerInfo.entitlements.active['Jetpacks Pro'] !== undefined;

            return isEntitled;
        } catch (e: any) {
            if (!e.userCancelled) {
                console.error("Purchase error:", e);
                Alert.alert("Purchase Error", e.message || "An unexpected error occurred.");
            }
            return false;
        }
    };

    return (
        <RevenueCatContext.Provider value={{ isPro, customerInfo, offerings, restorePermissions, purchasePackage }}>
            {children}
        </RevenueCatContext.Provider>
    );
};

export const useRevenueCat = () => {
    const context = useContext(RevenueCatContext);
    if (!context) {
        throw new Error("useRevenueCat must be used within a RevenueCatProvider");
    }
    return context;
};
