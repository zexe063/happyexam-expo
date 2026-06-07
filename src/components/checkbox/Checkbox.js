
import {Text, View} from "react-native"
import { TickIcon } from "@svgicon/icons";

function Checekbox({checked, value}){
    return(
        <View className = "w-full flex-row items-center gap-2">
        <View className={`w-6 h-6 border-2 rounded-lg justify-center items-center ${checked  ? "border-blue-B500" :  "border-gray-200"}`}>
          {checked  && <TickIcon size={12} color="#1cb0f6"></TickIcon>}
        </View>
 {value  && <Text className =" text-lg font-cofosansMedium">{value}</Text>}
        </View>
    )
}


export default Checekbox;

