import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, Text} from "react-native";
import { subscripionInfo } from "@constant/appData";
import ShadowButton from "@components/button/ShadowButton";
import { Image } from "expo-image";


function Subscription(){
    
    return(
        <SafeAreaProvider>
            <SafeAreaView className = "flex-1 bg-white">

        <View className ="flex-1">

            <View className =" gap-16 flex-1 py-16">

          <View className="w-full items-center">
            <Text className= " w-9/10  text-center font-cofosansBold text-3xl">Supercharge your Exam with Premium</Text>
            </View>

            <View className = "gap-2 px-8">

                {
                    subscripionInfo.map((item,i)=>{
                        return(
                            <View key={i} className ="flex-row items-center gap-2">
                                <Image source={item.icon} style={{width:48, height:48}} />
                                <Text className = " font-cofosansMedium text-lg">{item.label}</Text>
                            </View>
                        )
                    })
                }
            </View>

            </View> 


            <View className =" w-full items-center mb-10"> 

      <ShadowButton shadowView={"w-9/10 bg-black-950"} pressableColor={" bg-black-800"} text={"text-white font-cofosansMedium text-lg"}>
             Subscribed for ₹49
            </ShadowButton>
            
            </View> 


        </View>

        </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Subscription;