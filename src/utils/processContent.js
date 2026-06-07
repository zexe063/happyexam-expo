
import { InlineTeX } from "ratex-react-native"
import { View } from "react-native"

export const processContent = (c)=>{

     if(/\<br>/.test(c)){
      const split =  c.split("<br>")
    
     return(
        <View className = " gap-5">
            {
                split.map((item,index)=>{
                    return(
                     <InlineTeX key={index}  content={item} textStyle={{fontFamily:"cofosans-regular", fontSize:17}} />
                     
                    )
                })
            }
        </View>
     
        )

    }
    
     else return <InlineTeX content ={c}  textStyle={{fontFamily:"cofosans-regular", fontSize:17}} /> 
  }