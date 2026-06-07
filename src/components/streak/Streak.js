import { View,Text} from "react-native";
import { streakInfo } from "@constant/appData";
import { HexagonShape } from "@svgicon/icons";


function Streak(){
    return(

    <View className= " w-full flex-row justify-evenly">
    {
        streakInfo.map((item,i)=>{
            return(
                <View key={i} className= "items-center gap-2">
             <HexagonShape isActive={item.isCompleted}></HexagonShape>
             <Text className="font-cofosansMedium text-sm">{item.day}</Text>
                </View>
            )
        })
    }
    </View>
    )
}

export default Streak;