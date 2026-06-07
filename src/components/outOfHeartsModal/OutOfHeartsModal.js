import { View, Text, Modal } from "react-native"
import { Image } from "expo-image";
import { icons } from "@constant/assets";
import ShadowButton from "../button/ShadowButton";

function OutOfHeartsModal(){
    return(
        
        <Modal
        visible={true} 
        animationType="fade"
        transparent
        >
           <View className = "flex-1 justify-center items-center" style={{ backgroundColor: "rgba(0,0,0,0.5)"}}>
           <View className =" w-4/5 h-1/2 bg-white rounded-2xl">
      <Image source={icons.premiumHeart} style={{width:120, height:120}} />
           </View>
           </View>
        </Modal>
    )
}

export default OutOfHeartsModal;

