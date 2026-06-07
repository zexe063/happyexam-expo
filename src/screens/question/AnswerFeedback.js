import { View,Text, Pressable} from "react-native";
import  {BottomSheetModal, BottomSheetView} from "@gorhom/bottom-sheet"
import { Image } from "expo-image";
import { icons } from "@constant/assets";
import { ReportIcon } from "@svgicon/icons";
import ShadowButton from "src/components/button/ShadowButton";
import Animated, { useAnimatedStyle, useSharedValue, withSpring, Easing} from "react-native-reanimated";
import { useEffect } from "react";


function AnswerFeedback({levelCompleted, question, user, onOpenExplanationBottomSheet, onContinue, onReport}){


  const wrongMessages = {

  english:[

  "Oh shit! Not quite.",
  "Damn, so close!",
  "Rough luck!",
  "Ouch! Not that one.",
  "Maybe next time?"
    ],

  hindi:[
    "अरे यार!",
    "धत् तेरे की!",
    "बैड लक!",
    "अरे नहीं!",
    "कोई बात नहीं!"
  ]

  };

  



  const translateY = useSharedValue(150);
  
  useEffect(()=>{
   translateY.value = withSpring(question.isAttempt ? 0 : 150, {
    duration:300
   }) 
  },[question.isAttempt])

  const animateStyle = useAnimatedStyle(()=>({
    transform:[{translateY:translateY.value}]
  }))

    return(
     
    
        <Animated.View className ={`w-full absolute bottom-0 h-1/5 rounded-tl-3xl rounded-tr-3xl ${question.isCorrect ? "bg-green-100" :  "bg-gray-50"}`} style={animateStyle}>

          <View className =" flex-1 justify-evenly py-2">
          
           <View className = "flex-row items-center justify-between px-6">

            <View className="flex-row items-center gap-3 ">
             <Image source={question.isCorrect ? icons.confetti  : icons.magnify} style={{width:32, height:32}} />

            <Text className =" font-cofosansBold text-xl">
              {question.isCorrect ? user?.userPreference?.language === "english" ? "Correct" : "सही है" :  `${wrongMessages[user?.userPreference?.language === "english"  ? "english" : "hindi"][Math.floor(Math.random() * 5)]}`}
              </Text>

              {question.isCorrect && <Text className =" text-base font-cofosansBold text-green-700">+10 HEP</Text>}

            </View>

            <Pressable onPress={onReport}><ReportIcon size={24} /></Pressable>

           </View>

           <View className="flex-row justify-evenly">
            <ShadowButton shadowView={"w-1/4 bg-gray-950"} pressableColor={`${question.isCorrect ? "bg-green-900" :"bg-gray-200"}`} text={"font-cofosansMedium text-lg"} onClick={onOpenExplanationBottomSheet}>
             { user?.userPreference?.language === "english" ? "Why?" : "क्यों?" }
            </ShadowButton>

            <ShadowButton shadowView={`w-3/5 ${question.isCorrect ? "bg-green-700" :"bg-black-950"}`} pressableColor={`${question.isCorrect ? "bg-green-600" :" bg-black-800"}`} text={"text-white text-lg font-cofosansMedium"} onClick={onContinue}>

            {levelCompleted ?  user?.userPreference?.language === "english" ? "Level completed" : "लेवल पूरा" : user?.userPreference?.language === "english"  ?  "Continue" : "आगे बढ़ें"}
            </ShadowButton>

           </View>

           </View>

           </Animated.View>
      
    )
}

export default AnswerFeedback