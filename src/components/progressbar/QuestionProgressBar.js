
import { Pressable, View } from "react-native";
import Animated, {useSharedValue, useAnimatedStyle, withTiming, Easing, withSpring} from "react-native-reanimated";
import { ArrowLeftIcon } from "@svgicon/icons";
import { useEffect } from "react";



function QuestionProgressBar({currentLength,totalLength, maxReachedLength, onClick}){

     
    const maxReachedWidth =  useSharedValue(0);
    const  progressWidth = useSharedValue(0);

    useEffect(()=>{
    progressWidth.value = withTiming((100/totalLength)*currentLength,{
        duration:400,
        easing:Easing.out(Easing.cubic)
    })

    maxReachedWidth.value = withTiming((100/totalLength)*maxReachedLength,{
        duration:400,
        easing:Easing.out(Easing.cubic)
    })
    },[currentLength])

    const currentanimatedStyle = useAnimatedStyle(()=>({
        width: `${progressWidth.value}%`
    }))

    const maxReachedAnimatedStyle = useAnimatedStyle(()=>({
     width:`${maxReachedWidth.value}%`
    }))
    
    return(
        <View className = " w-fit h-10 flex-row gap-3  items-center ">
         <Pressable onPress={onClick}><ArrowLeftIcon  size={24}></ArrowLeftIcon></Pressable>

    <View className =" relative w-4/5 bg-gray-200 h-3 rounded-full">
     <Animated.View className ="absolute top-0 left-0 bg-green-300 h-full rounded-full"  style={maxReachedAnimatedStyle}></Animated.View>
    <Animated.View className ="absolute top-0 left-0  bg-green-600 h-full rounded-full"  style={currentanimatedStyle}></Animated.View>

 
    </View>

        </View>
    )
}

export default QuestionProgressBar;