





import { Pressable, Text} from "react-native"

function NormalButton({children, pressableColor, text, onClick}){
     return(
       <Pressable  className ={` ${pressableColor} h-12 justify-center items-center rounded-full`} onPress={onClick}>
             <Text className={`${text}`} > {children} </Text>
        </Pressable>
                 
    )
}

export default NormalButton;