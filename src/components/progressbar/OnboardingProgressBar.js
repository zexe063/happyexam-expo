import { Pressable, View } from "react-native";
import Animated, {useSharedValue, useAnimatedStyle, withTiming, Easing} from "react-native-reanimated";
import { ArrowLeftIcon } from "@svgicon/icons";
import { useEffect } from "react";



function OnboardingProgressBar({currentLength,totalLength, onClick}){

    const  progressWidth = useSharedValue(25);

    useEffect(()=>{
    progressWidth.value = withTiming((100/totalLength)*currentLength,{
        duration:400,
        easing:Easing.out(Easing.cubic)
    })
    },[currentLength])



    const animatedStyle = useAnimatedStyle(()=>({
        width: `${progressWidth.value}%`
    }))
    
    return(
        <View className = " w-screen h-10 flex-row gap-4 items-center px-5 ">
         <Pressable onPress={onClick}><ArrowLeftIcon  size={22}></ArrowLeftIcon></Pressable>

    <View className =" relative w-4/5 bg-gray-200 h-2 rounded-full">
 <Animated.View className ="absolute top-0 left-0  bg-green-600 h-full rounded-full"   style={animatedStyle} ></Animated.View>
    </View>

        </View>
    )
}

export default OnboardingProgressBar;