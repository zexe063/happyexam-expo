import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, Text, useWindowDimensions, Pressable} from "react-native";
import { useSelector } from "react-redux";
import { EditIcon, SettingIcon } from "@svgicon/icons";
import { icons } from "@constant/assets";
import NormalButton from "src/components/button/NormalButton";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";

function Profile(){

    const user = useSelector((state)=> state.auth.user);
    const navigation = useNavigation()
  
    const {width, height} = useWindowDimensions();
    const leaderboardHeight  = `${Math.floor(height/10*5.8)}`

    const profileInfo = [
        {
          icon:icons.HEP,
          value: user.HEP,
          label:"Total points",
           
        },
        {   icon:icons.streak,
            value:4,
            label:"Streak"
        }
    ]

       
    return(
     <SafeAreaProvider>
        <SafeAreaView className = "flex-1 bg-white">

            <View className="flex-1 gap-8">

           {/* here Avatar  */}
            <View className =" flex-row justify-between  items-center px-6">

                <View className="flex-row items-center gap-5">

                <Pressable className =  " relative w-20 h-20  rounded-full justify-center items-center" style={{backgroundColor:`${user.avatar.bgcolor}`}} onPress={()=> navigation.navigate("Avatar")}>
                 
               <Image source={`https://images.happyexam.in/class10/avatars/${user.avatar.id}.svg`} style={{width:45, height:45}}  contentFit="contain" />

               <View className =" w-6 h-6 bg-white absolute top-11 left-13 rounded-full justify-center items-center">
                <View className="w-5 h-5 bg-gray-100 rounded-full justify-center items-center"><EditIcon size={12} /></View>
               </View>
                
                </Pressable>

               <Text className =" font-cofosansBold text-xl">{user.first_name}</Text>

               </View>

               <Pressable onPress={()=> navigation.navigate("Setting")}><SettingIcon /></Pressable>
                
            </View>

            {/* here profileInfo */}

            <View className ="w-full flex-row gap-5 justify-center">
                {
                    profileInfo.map((item,i)=>{
                        return(
                            <View key={i} className =" w-2/5 h-24 rounded-2xl border-2 border-solid border-gray-200 flex-row gap-3 px-3 items-center">
                               
                              <View>
                                <Image source={item.icon} />
                                </View>

                                <View >
                                    <Text className =" font-cofosansBold text-2xl">{item.value}</Text>
                                    <Text className =" font-cofosansRegular text-lg text-gray-400">{item.label}</Text>
                                    </View>
                                  
                                  </View>
                        )
                    })
                }
            </View>

            {/* here Leaderboard  */}

            <View className ="w-[86%] border-2 border-solid border-gray-200 self-center rounded-3xl justify-center items-center py-8" style={{height:leaderboardHeight}}>
             
             <View className=" w-full flex-1 justify-center items-center gap-5">

                <Image source={icons.league} style={{width:84, height:90}}  contentFit="contain"/>

            <Text className =" font-cofosansBold text-2xl">Ready to Dominate</Text>

            <Text className ="w-4/5 text-center text-[15px] font-cofosansRegular text-gray-400">
            Your {user.HEP} HEP points will give you a great head to head start
            </Text>

             </View>

              <NormalButton pressableColor={" w-9/10 bg-gray-B100"} text={"font-cofosansMedium text-lg  text-gray-400"}>Coming soon</NormalButton>
              
                </View> 


            </View>
        </SafeAreaView>
     </SafeAreaProvider>
    )
}

export default Profile;