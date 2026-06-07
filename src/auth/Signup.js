import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, TextInput, Text, BackHandler,  Keyboard} from "react-native";
import {signgupInfo} from "@constant/appData";
import {Controller, useForm} from "react-hook-form"
import { useCallback, useEffect, useRef, useState } from "react";
import OnboardingProgressBar from "@components/progressbar/OnboardingProgressBar";
import LogoAnimation from "src/animations/LogoAnimation";
import Animated, { SlideInRight, SlideOutLeft, Easing, useSharedValue, withSpring, useAnimatedStyle } from "react-native-reanimated";
import ShadowButton from "src/components/button/ShadowButton";
import { useFocusEffect, useNavigation} from "@react-navigation/native";
import { avatarCollection } from "@constant/assets";

function Signup({route}){

     const navigation = useNavigation()
    const [signupIndex, setSignupIndex] = useState(0);
    const signupData = signgupInfo[signupIndex];
    const [isFocused, setIsFocused]= useState(false);
    const userPreference = route.params;
    const keywordHeight =  useSharedValue(0)
    const translateXStyle = useAnimatedStyle(()=>({
      transform:[{translateY: -keywordHeight.value+25}]
    }))
  
    const {
        handleSubmit,
        control,
        formState:{
            errors
        }
    } = useForm()
    
    
  
     useEffect(()=>{
       const show =  Keyboard.addListener("keyboardDidShow", (e)=>{
           keywordHeight.value = withSpring(e.endCoordinates.height, {duration:300})
        })

        const hide = Keyboard.addListener('keyboardDidHide', (e)=>{
        keywordHeight.value  = withSpring(0, {duration:300})
        })


        return ()=>{
          show.remove();
          hide.remove()    
            }

     },[])


     

    function handleSumitAndContinue(data){
        if(signgupInfo.length -1 === signupIndex) {
            const  user = {
                email:data.Email,
                first_name: data.Firstname,
                last_name:data.Lastname,
                age:data.Age,
                password:data.Password,
                userPreference:userPreference,
                avatar: avatarCollection[Math.floor(Math.random()*12)],
                levelCompleted:[]
            }
            console.log(user)
            return null;
        }
       if(data)setSignupIndex((prev)=> prev+1)
    }


    function handleInputPrevious(){
         if(signupIndex  < 1)  return false;
        setSignupIndex((prev)=>prev-1)
        return true;
    }


  


      useFocusEffect(
        useCallback(()=>{
          const backHandler= BackHandler.addEventListener("hardwareBackPress", handleInputPrevious);
          return ()=> backHandler.remove()
        },[signupIndex])
      )

    return(
        <SafeAreaProvider>
        <SafeAreaView className =" bg-white flex-1">
    
    <View className ="flex-1 gap-8 py-5">

    <OnboardingProgressBar 
    currentLength = {signupIndex+1}
     totalLength = {signgupInfo.length}
      onClick = {handleInputPrevious}
      />

<View className ="flex-1 relative overflow-hidden">

  <Animated.View
       key={signupIndex}
       entering={SlideInRight.duration(300). easing(Easing.out(Easing.cubic))}
       exiting={SlideOutLeft.duration(300).easing(Easing.out(Easing.cubic))}
       className= "w-full absolute gap-5"
       >

          <View className ="w-full flex-row items-center gap-5 px-6">
            <LogoAnimation></LogoAnimation>
            <Text className = "font-cofosansMedium text-xl">{signupData.ask}</Text>
          </View>
        
        <View className =" w-full ml-6 gap-2 ">

        <Controller 
        name={signupData.label}
        control={control}
        render={({field:{onChange, value}})=>(
         <TextInput
          placeholder={signupData.label}
          inputMode={signupData.inputMode}
          placeholderTextColor="#ABA1A1"
          onFocus={()=> setIsFocused(true)}
           className ={`w-9/10 h-13 border border-solid ${isFocused ? "border-black-A950" :" border-gray-200"} px-4 rounded-xl font-cofosansMedium text-lg`}  value={value} onChangeText={onChange}
            
            />
    )}
    rules={signupData.rules}
  />

{
errors[signupData.label] && 
<Text className = "text-red-500 font-cofosansRegular px-1">{errors[signupData.label].message} </Text>
}
 </View>

  </Animated.View>

        </View>
        

        <Animated.View className = "relative justify-center items-center mb-8"  style={translateXStyle}>
            <ShadowButton shadowView={"w-9/10 bg-black-950"} pressableColor={" bg-black-800"} text={"text-white font-cofosansMedium text-lg"}  onClick={handleSubmit(handleSumitAndContinue)}>
             Continue    
             </ShadowButton>
        </Animated.View>
        
        </View>

        </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Signup;