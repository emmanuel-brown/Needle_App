import { ThemedView, } from "@/components/ThemedView";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useTheme } from "@/hooks/themeProvider";
import { useRouter } from "expo-router";
import { View } from "react-native";


export default function WelcomeScreen() {
    const { theme, toggleTheme } = useTheme()
    const router = useRouter()

    return (
        <ThemedView className="h-full w-full justify-center bg-primary items-center">
            <Text 
                className="font-bold text-lg text-white text-center text-4xl"
            >
                Welcome to Needle
            </Text>
            <View className="gap-4 w-[70%]">
                <Text size='lg' className="dark:text-white">
                    ✨ Make service requests — ask for prayer, assistance, or support when you need it.
                </Text>
                <Text size='lg' className="dark:text-white">
                    🤝 Join communities — connect with groups from your local church building.
                </Text>
                <Text size='lg' className="dark:text-white">
                    💬 Stay in touch — chat with others, share updates, and encourage one another.
                </Text>
                <Text size='lg' className="dark:text-white">
                    🏠 Stay connected — each church building has its own space for requests and conversations, keeping everything organized and meaningful.
                </Text>
            </View>
            <Button 
                className="bg-red-500 dark:bg-blue-600" 
                onPress={() => toggleTheme()}
                action='primary'
                size='lg'
            >
                <ButtonText>
                    This is a test
                </ButtonText>
            </Button>
            <Text 
                size='lg'
                className="dark:text-white"
            >
                The theme is {theme || 'light'}
            </Text>
        </ThemedView>
    )
}