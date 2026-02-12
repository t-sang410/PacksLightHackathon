import { forwardRef, useImperativeHandle, useRef } from 'react';
import ConfettiCannon from 'react-native-confetti-cannon';
import { View } from 'react-native';

export interface ConfettiRef {
    explode: () => void;
}

const Confetti = forwardRef<ConfettiRef>((props, ref) => {
    const cannonRef = useRef<ConfettiCannon>(null);

    useImperativeHandle(ref, () => ({
        explode: () => {
            cannonRef.current?.start();
        }
    }));

    return (
        <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100 }}>
            <ConfettiCannon
                ref={cannonRef}
                count={50}
                origin={{ x: -10, y: 0 }}
                autoStart={false}
                fadeOut={true}
                colors={['#E76F51', '#1E3A8A', '#F4A261', '#E9C46A']}
            />
        </View>
    );
});

export default Confetti;
