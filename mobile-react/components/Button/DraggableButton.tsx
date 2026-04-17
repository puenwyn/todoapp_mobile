import React, { useRef } from "react";
import { Animated, PanResponder, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";

const { width } = Dimensions.get("window");

export default function DraggableFAB() {
    const pan = useRef(new Animated.ValueXY()).current;

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,

            onPanResponderGrant: () => {
                pan.setOffset({
                    x: (pan.x as any).__getValue?.() ?? 0,
                    y: (pan.y as any).__getValue?.() ?? 0,
                });
                pan.setValue({ x: 0, y: 0 });
            },

            onPanResponderMove: Animated.event(
                [null, { dx: pan.x, dy: pan.y }],
                { useNativeDriver: false }
            ),

            onPanResponderRelease: () => {
                pan.flattenOffset();

                const x = (pan.x as any).__getValue?.() ?? 0;

                const isLeft = x < 0;

                Animated.spring(pan, {
                    toValue: {
                        x: isLeft ? -width / 2 + 60 : width / 2 - 60,
                        y: (pan.y as any).__getValue?.() ?? 0,
                    },
                    useNativeDriver: false,
                }).start();
            },
        })
    ).current;

    return (
        <Animated.View
            {...panResponder.panHandlers}
            style={[
                {
                    position: "absolute",
                    bottom: 40,
                    right: 20,
                    zIndex: 9999,
                    elevation: 10,
                },
                {
                    transform: pan.getTranslateTransform(),
                },
            ]}
        >
            <LinearGradient
                colors={["#6EC1FF", "#A78BFA", "#FBCFE8"]}
                style={{ borderRadius: 50 }}
            >
                <AntDesign
                    name="appstore-add"
                    size={30}
                    color="#fff"
                    style={{ padding: 20 }}
                />
            </LinearGradient>
        </Animated.View>
    );
}