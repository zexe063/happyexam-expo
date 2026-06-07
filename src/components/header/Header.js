import { View,Text, Pressable, Alert } from "react-native";
import { useSelector } from "react-redux";
import { icons } from "@constant/assets";
import { Image } from "expo-image";
import { useRef } from "react"
import { StreakIcon } from "@svgicon/icons";
import StreakBottomSheet from "./bottomSheet/StreakBottomSheet";
import HeartBottomSheet from "./bottomSheet/HeartBottomSheet";
import { useNavigation } from "@react-navigation/native";


function Header(){
    const navigation = useNavigation()
    const user  = useSelector((state)=> state.auth.user)
    const streakBottomSheetRef = useRef();
    const heartBottomSheetRef = useRef()

   
 const headerInfo = [
        {
             label:"hearts",
            icon:  icons.hearts,
             value:  user.hearts
        },
        
        {  
            label:"streak",
            value:user.currentStreak
        }
    ]

  function  onCloseHeartBottomSheet(){
     heartBottomSheetRef?.current?.dismiss();
     navigation.navigate("Subscription")
      }

    return(
        <>
        <View className = "w-full  flex-row  px-6">
         {
            headerInfo.map((item,i)=>{
                return(
                    item.label === "hearts" ? 

                     <Pressable key={i} className ={ `w-20 h-13 flex-row just justify-center  items-center gap-1 border-2 border-solid border-gray-200 rounded-full px-3`}
                    onPress={()=> heartBottomSheetRef?.current?.present()}
                    > 
                   <Image source={item.icon} style={{width:28, height:28}} />
                 <Text className =" font-cofosansMedium text-xl">{item.value}</Text>
                    </Pressable>  
                   
                   :

                     <Pressable key={i} className = " w-20 h-13 flex-row items-center ml-auto  gap-1 border-2 border-solid border-gray-200 rounded-full px-1" onPress={()=> streakBottomSheetRef?.current?.present()}> 
                     <StreakIcon size={32} color="#7FF62F"></StreakIcon>
                      <Text className =" font-cofosansMedium text-xl">2</Text>
                    </Pressable>

                     )})
         }
        </View>

       <HeartBottomSheet hearts={user.hearts} heartBottomSheetRef={heartBottomSheetRef} onCloseHeartBottomSheet={onCloseHeartBottomSheet}  />

      <StreakBottomSheet streakBottomSheetRef={streakBottomSheetRef} onCloseStreakBottomSheet={()=> streakBottomSheetRef?.current?.dismiss()} />
        </>
    )
}

export default Header;