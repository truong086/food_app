import CartButton from "@/components/CartButton";
import { images, offers } from "@/constants";
import useAuthBear from "@/store/auth.store";
import cn from "clsx";
import { Fragment } from "react";
import { FlatList, Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../globals.css";
 
export default function Index() {
  const {user} = useAuthBear()
  // console.log("User: ", JSON.stringify(user, null, 2)) // Hiển thị dữ liệu dạng Json
  return (
     <SafeAreaView className="flex-1 bg-white">
      
      <FlatList
        data={offers}
        renderItem={({item, index}) => {
          const isEvent:boolean = index % 2 === 0

          return (
            <View>
              <Pressable className={cn("offer-card", isEvent ? "flex-row-reverse" : "flex-row")} style={{
                backgroundColor: item.color
              }}
              android_ripple={{
                color: "#fffff22"
              }}
              >
               {({pressrd}) => (
                <Fragment>
                  <View className={"h-full w-1/2"}>
                    <Image source={item.image} className={"size-full"} resizeMode={"contain"} />
                  </View>

                  <View className={cn("offer-card__info", isEvent ? 'pl-10' : 'pr-10')}>
                    <Text className="h1-bold text-white leading-tight">
                      {item.title}
                    </Text>
                    <Image className="size-10" resizeMode="contain" tintColor="#ffffff" source={images.arrowRight} />
                  </View>
                </Fragment>
                
               )}
              </Pressable>
            </View>
          )
        }}
        contentContainerClassName="pb-28 px-5"
        ListHeaderComponent={() => ( // Header nằm trong thanh trượt (Scroll)
          <View className="flex-between flex-row w-full my-5">
            <View className="flex-start">
            <Text className="small-bold text-primary">DELIVER TO</Text>
            <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
              <Text className="paragraph-bold text-dark-100">Croatia</Text>
              <Image source={images.arrowDown} className="size-3" resizeMode="contain"/>
            </TouchableOpacity>
          </View>
          <CartButton />
          </View>
        )}
        // ListFooterComponent={() => (
        //   <Button title='Try!' onPress={ () => { Sentry.captureException(new Error('First error')) }}/>
        // )}
      />
     </SafeAreaView>
  );
}