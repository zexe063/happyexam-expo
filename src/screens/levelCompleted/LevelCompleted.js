import { BackHandler, Text, View } from "react-native"
import { SafeAreaProvider ,SafeAreaView } from "react-native-safe-area-context"
import { icons } from "@constant/assets";
import {Image}  from "expo-image"
import ShadowButton from "@components/button/ShadowButton";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback } from "react";
import { Asset } from "expo-asset";
import Sound from "react-native-sound";
import { LinearGradient } from "expo-linear-gradient";
import { useSelector } from "react-redux";


const continueAudio = Asset.fromModule(require("@/assets/audio/continue.mp3")).uri;
const continuePlayer  = new Sound(continueAudio);

function LevelCompleted({route}){
    const navigation = useNavigation();
    const user = useSelector((state)=> state.auth.user);
    const quizStats = route?.params?.quizStats;


    function handleLevelCompleted(){
        continuePlayer.setCurrentTime(0)
        continuePlayer.play();
        navigation.replace("Level", route.params.routeParams);
    }

     useFocusEffect(
        useCallback(()=>{
          const backHandler =   BackHandler.addEventListener("hardwareBackPress",  ()=> true);
          return ()=> backHandler.remove()
        }),
     )


     

    return(
        
        <SafeAreaProvider>
            <SafeAreaView className  = "flex-1 bg-white">
                <View className ="flex-1">

                    <View className =" h-1/2  items-center justify-center">
                        <Image source={icons.lessonCompleted} style={{width:150, height:150}} />
                     </View>

                     <View className =" h-1/2  items-center gap-10">

                     <Text className ="font-cofosansBold text-4xl">
                         {user?.userPreference?.language === "english" ?"Level complete!" : "लेवल पूरा!"}
                        </Text>
                      
                      <View className ="flex-row gap-5">

                        
                   <LinearGradient
                     colors={['#E4F0F6', '#ffffff']}
                   className="w-39 h-43 border-2 border-solid border-gray-200 justify-center items-center"
                   start={{x:0, y:1}}
                   end={{x:0, y:0}}
                   locations={[0,0.65]}
                   style={{borderRadius:20}}
                   >
                    <Text className ="font-cofosansMedium text-5xl">{quizStats.correct*10}</Text>
                     <Text className=" absolute bottom-5 font-cofosansMedium text-gray-600 text-sm">
                          {user?.userPreference?.language === "english" ?" TOTAL HEP" : "कुल पॉइंट्स "}
                        </Text>

                   </LinearGradient>

                      
                    <LinearGradient
                     colors={['#e4f6ea', '#ffffff']}
                   className=" relative w-39 h-43 border-2 border-solid border-gray-200 justify-center items-center"
                   start={{x:0, y:1}}
                   end={{x:0, y:0}}
                   locations={[0,0.65]}
                   style={{borderRadius:20}}
                   >
                    <View className =" flex-row  justify-center items-center">
                        <Text className ="font-cofosansMedium text-5xl">{quizStats.correct}</Text>
                    <Text className="font-cofosansMedium text-2xl text-green-700">/10</Text>
                    </View>
                    
                    <View className=" absolute bottom-5">
                        <Text className="font-cofosansMedium text-gray-600 text-sm">
                              {user?.userPreference?.language === "english" ?"CORRECT" : "सही है "}
                        </Text>
                    </View>

                   </LinearGradient>

                      </View>

                     </View>

                </View>

                <View className =" w-full  items-center mb-5">
                 <ShadowButton shadowView={"w-9/10 bg-black-950"} pressableColor={" bg-black-800"} text={"text-white font-cofosansMedium text-lg"} onClick={handleLevelCompleted}>
                   {user?.userPreference?.language === "english" ? "Continue" : "जारी रखें"}
                  </ShadowButton>    
                </View>

            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default LevelCompleted;