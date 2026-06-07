import { View, Text} from "react-native";
import { icons } from "@constant/assets";
import ShadowButton from "../button/ShadowButton";
import { Image } from "expo-image";


function NetWorkError({title, message, onRetry}){
     return(
      <View className=" flex-1 justify-center items-center">

        <View className=" w-full flex-1 justify-center items-center gap-4">
             <Image  source={icons.networkErrorIcon} style={{width:150, height:150}} contentFit="contain"/>
               <Text className = "text-2xl font-cofosansBold">{title}</Text>
                 <Text className= " w-3/4 text-center text-gray-400 font-cofosansRegular text-lg">{message}</Text>
        </View>
        
         <View className=" w-full flex-1justify-end items-center py-8">
               <ShadowButton shadowView={"w-9/10 bg-black-950 rounded-full"} pressableColor={"bg-black-800"} text={"text-white font-cofosansMedium text-xl"} onClick={onRetry}>Retry</ShadowButton>
            </View>
        </View>
     )
}

export default NetWorkError