import { View,Text} from "react-native"
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetView } from "@gorhom/bottom-sheet"
import NormalButton from "@components/button/NormalButton"
import { BatteryEnergyIcon,StreakIcon } from "@svgicon/icons"
import Streak from "@components/streak/Streak"

function StreakBottomSheet({streakBottomSheetRef, onCloseStreakBottomSheet}){

    const  renderBackDrop = ((props)=>(
         <BottomSheetBackdrop
         {...props}
         appearsOnIndex={0}
         disappearsOnIndex={-1}
         pressBehavior="close"
        />
    ))

    return(
         <BottomSheetModal  style={{flex:1}} ref={streakBottomSheetRef}  snapPoints={["35%"]} enableDynamicSizing={false} backdropComponent={renderBackDrop}>
    <BottomSheetView  className=" h-full justify-around pb-5 ">

     <View className="flex-row px-5 justify-between">

    <View className ="flex-row items-center gap-1">
         <StreakIcon color="#7FF62F" size={42} />
        <Text className=" font-cofosansBold text-3xl">2</Text>
    </View>

    <BatteryEnergyIcon size={36}></BatteryEnergyIcon>

     </View>
    <Text className=" font-cofosansMedium text-gray-400  text-lg px-6 ">You’ re on a 2 days streak</Text>
      <Streak></Streak>

   <View className="w-full justify-center items-center">
      <NormalButton pressableColor={"w-9/10 bg-black-800"} text={"font-cofosansMedium text-white text-lg"} onClick={onCloseStreakBottomSheet}>Continue</NormalButton>
      </View>

    </BottomSheetView>
 </BottomSheetModal>
    )
}

export default StreakBottomSheet