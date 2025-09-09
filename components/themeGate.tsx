import { useTheme } from '@/hooks/themeProvider';
import { ReactNode } from 'react';
import { GluestackUIProvider } from './ui/gluestack-ui-provider';


export default function ThemeGate({
    children
}: {
    children: ReactNode
}) {
    const { theme } = useTheme()

    return (
        <GluestackUIProvider mode={theme}>
            {children}
        </GluestackUIProvider>
    )
}