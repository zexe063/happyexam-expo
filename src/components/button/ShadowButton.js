



import { Pressable,Text, View } from "react-native"

function ShadowButton({children, shadowView, pressableColor, text, onClick}){
     return(
       <View  className ={` ${shadowView} h-13 rounded-full borders-solid `}>
            <Pressable className={` w-full ${pressableColor} h-12 rounded-full justify-center items-center`} onPress={onClick}>

                <Text className={`${text}`} > {children} </Text>
             </Pressable>
        </View>
                 
    )
}

export default ShadowButton;