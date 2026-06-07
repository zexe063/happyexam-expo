import { useCallback, useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Pressable, Alert, BackHandler} from "react-native";
import { onboardingInfo } from "@constant/appData";
import OnboardingProgressBar from "@components/progressbar/OnboardingProgressBar";
import LogoAnimation from "@animation/LogoAnimation";
import ShadowButton from "@components/button/ShadowButton";
import NormalButton from "@components/button/NormalButton";
import Animated, {SlideInRight, SlideOutLeft, Easing} from "react-native-reanimated";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Image } from "expo-image"


function Onboarding(){

    const navigation = useNavigation();
    const [onboardingIndex, setOnboardingIndex] = useState(0)
    const [onboardingData, setOnboardingData] =  useState(onboardingInfo);
    const onboarding =  onboardingData[onboardingIndex]
    const [selectedData , setSelecedData] = useState({});

    function handleOptionSelection(label, selectedIndex){
       setOnboardingData((prev)=> onboardingData.map((item, index)=> onboardingIndex == index ? ({...item, optionSelectedIndex: selectedIndex}) : item ))
       setSelecedData((prev)=> ({...prev, [onboarding.key]: label }))
    }

    function handleOptionContinue(){
         if(onboardingData.length -1 === onboardingIndex)  return navigation.navigate("Signup", selectedData)
          setOnboardingIndex((prev)=> prev+1)
    }

    function handleOptionPrevious(){
         if(onboardingIndex < 1) return false;
         setOnboardingIndex((prev)=> prev-1)
         return true;
    }


    useFocusEffect(
        useCallback(()=>{
          const backHandler = BackHandler.addEventListener("hardwareBackPress", handleOptionPrevious)
          return ()=> backHandler.remove();
        },[onboardingIndex])
    )

    return(
        <SafeAreaProvider>
            <SafeAreaView className= "bg-white flex-1">

                <View className ="flex-1 gap-8 py-5">

             <OnboardingProgressBar 
             currentLength ={onboardingIndex+1} 
             totalLength = {onboardingData.length}  
             onClick={handleOptionPrevious}
              />
      
         <View className = "flex-1 relative overflow-hidden">

       <Animated.View 
       key={onboardingIndex}
      entering={SlideInRight.duration(350).easing(Easing.out(Easing.cubic))}
      exiting={SlideOutLeft.duration(350).easing(Easing.out(Easing.cubic))}
        className = "flex-1"
        >
    {
        onboarding.type === "mcq" ? 

    <View className =" gap-8">

       <View className ="w-full flex-row items-center gap-5 px-6">
         <LogoAnimation></LogoAnimation>
         <Text className = "font-cofosansMedium text-xl">{onboarding.ask}</Text>
       </View>

       <View className =" w-full justify-center items-center gap-3">
        {
            onboarding.element.map((item,index)=>{
                return(
                    <Pressable key={index} className ={`w-9/10 border-2 border-solid ${onboarding.optionSelectedIndex === index ?  " bg-blue-50 border-blue-400": "border-gray-200"} h-15 rounded-2xl flex-row gap-10  items-center  px-5`} onPress={()=>handleOptionSelection(item.label,index)}>
                        <Image source={item.icon} style={{width:36, height:36}}  />
                        <Text className ="font-cofosansMedium text-lg">{item.label}</Text>
                    </Pressable>
                )
            })
        }
       </View>
       
       </View>

        :

         <View className ="flex-1 justify-center items-center gap-2">
        <LogoAnimation width={80} height={80}></LogoAnimation>
        <Text className =" font-cofosansMedium text-2xl ml-2">{onboarding.label}</Text>
        </View>
      }

       </Animated.View>
     </View>

  

     <View  className =" w-full justify-center items-center mb-5">
    {
        onboarding.optionSelectedIndex  === null ? 
        <NormalButton pressableColor={"w-9/10 bg-gray-100"} text={"text-gray-400 font-cofosansMedium text-lg"}>{onboardingData.length-1 === onboardingIndex? "Create your account" :"Continue"}</NormalButton>
         : 

         <ShadowButton shadowView={"w-9/10 bg-black-950"} pressableColor={" bg-black-800"} text={"text-white font-cofosansMedium text-lg"} onClick={handleOptionContinue}>
            {onboardingData.length-1 === onboardingIndex? "Create your account" :"Continue"}
            </ShadowButton>
    }
</View>

</View>
        </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Onboarding;