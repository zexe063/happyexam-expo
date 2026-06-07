import { icons } from "@constant/assets";
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { Image } from "expo-image";
import { useCallback } from "react";
import { Text, View } from "react-native";
import ShadowButton from "src/components/button/ShadowButton";


function HeartBottomSheet({hearts, heartBottomSheetRef, onCloseHeartBottomSheet}){

    const renderBackDrop = (props)=>(
        <BottomSheetBackdrop 
        {...props}
        pressBehavior="close"
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        />
    )
    return(
        <BottomSheetModal ref={heartBottomSheetRef}  snapPoints={["35%"]} enableDynamicSizing={false} backdropComponent={renderBackDrop}>

              <BottomSheetView className = "h-full items-center gap-5 py-4">

                <View className ="flex-row items-center gap-2">
                 <Image source={icons.hearts} width = {72} height={72} />
                 <Text className="font-cofosansMedium text-[48px]">{hearts}</Text>
                </View>

                <View className ="gap-4">
                <Text className ="font-cofosansBold text-2xl">You have total {hearts} energy</Text>
                <Text className ="font-cofosansMedium text-lg text-center text-gray-600">Energy powers your Lives</Text>
                 </View>


            <ShadowButton shadowView={"w-9/10 bg-yellow-600"} pressableColor={"bg-yellow-500"} text={"font-cofosansMedium text-lg"} onClick={onCloseHeartBottomSheet}>
              Unlock unlimited energy
            </ShadowButton>
            
              </BottomSheetView>
        </BottomSheetModal>
    )
}

export default HeartBottomSheet;