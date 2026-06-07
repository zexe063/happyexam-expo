
import { Text,View } from "react-native"
import { icons } from "@constant/assets";
import {SafeAreaProvider, SafeAreaView}  from "react-native-safe-area-context"
import ShadowButton from "@components/button/ShadowButton";
import { useNavigation } from "@react-navigation/native";
import {Image} from "expo-image";

import { store } from "index";

function Welcome(){
    const navigation = useNavigation();

    return(
        <SafeAreaProvider>
            <SafeAreaView className=" flex-1 bg-white">
                <View className = "w-full h-full"> 
                    
                 <View  className ="mt-16 gap-10 ">
                    <View className ="items-center">
                   <Image source={icons.welcomeIllustration} style={{width:350, height:350}} contentFit="contain"  />
                
                   </View>
                   
                   <View className ="items-center px-6">
                   <Text className ="font-cofosansMedium font-medium text-gray-400 text-lg text-center">Practice with 5,000+ questions across 8 subjects and walk into every exam, happy</Text>
                   </View>
                   </View>

                   <View className =" flex-1 gap-2 justify-end items-center pb-8">

                    <ShadowButton shadowView={"w-9/10 bg-green-700"} pressableColor={"bg-green-500"} text={"font-cofosansMedium text-white text-lg"} onClick={()=> navigation.navigate("Onboarding")}>Get started</ShadowButton>

                    <ShadowButton shadowView={"w-9/10 bg-gray-200 border border-solid border-gray-200"} pressableColor={"bg-white"} text = {"font-cofosansMedium text-lg"} onClick={()=> navigation.navigate("Dashboard")}>Existing user</ShadowButton>

                    <ShadowButton shadowView={"w-9/10 bg-gray-200 border border-solid border-gray-200"} pressableColor={"bg-white"} text = {"font-cofosansMedium text-lg"} onClick={()=> navigation.navigate("Login")}>Login </ShadowButton>
                   </View>


                    </View>


            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Welcome;