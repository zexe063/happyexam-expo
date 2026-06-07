import { View, Text, Pressable} from "react-native";
import { NotificationIcon } from "@svgicon/icons";
import { interpolateColor, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import Animated from "react-native-reanimated";
import { useSelector } from "react-redux";
import { toastSuccess, toastFail } from "@utils/toast";
import { useUserProfileMutation } from "@slices/happyExamApi";


const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function Notification(){

    const user = useSelector((state)=> state.auth.user);
    const isEnabled = useSharedValue(user?.userPreference?.notification ? 1: 0);
    const [userProfile]   = useUserProfileMutation()


    const colorAnimateStyle = useAnimatedStyle(()=>({
        backgroundColor: interpolateColor(
            isEnabled.value,
            [0,1],
            ["#f2f2f2", "#08ED50"]
        )
    }))

    const translateAnimatedStyle = useAnimatedStyle(()=>({
        transform:[{translateX : isEnabled.value * 18}],
        width : 17 + isEnabled.value * 7,
        height: 17 + isEnabled.value * 7
    })) 



    async function onSave(){
         isEnabled.value = withSpring(isEnabled.value ===1 ? 0 : 1 , {duration:300})
    
         try{
            const userProfileData = await userProfile({payload:{"userPreference.notification" : !user.userPreference.notification}}).unwrap();
            if(userProfileData.success) return toastSuccess(userProfileData?.message);
         }
         catch(err){
            console.log(err)
            if(err) return toastFail(err?.data?.message);
         }
        }



return(
    <View className  = "flex-row justify-between items-center">
      <View className =" flex-row gap-3">
          <NotificationIcon />
        <Text className ="font-cofosansRegular text-lg">Notification</Text>
      </View>

         
         <AnimatedPressable className ="w-14 h-34px rounded-full  justify-center px-2" style={colorAnimateStyle}  onPress={onSave}>
          <Animated.View className =" relative w-5 h-5 rounded-full bg-white" style={translateAnimatedStyle}>

            </Animated.View>
        </AnimatedPressable>
         
    
    

    </View>
)
}

export default Notification;




