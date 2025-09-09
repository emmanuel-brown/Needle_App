// gluestack-ui.config.ts (v3)
// import { createConfig } from '@gluestack-ui/themed';

// -------------------
// Tokens
// -------------------
// Define the design system: colors, radii, spacing, fonts, sizes, etc.
// These tokens can be used in components via the `$` prefix
const tokens = {
  colors: {
    // Primary brand color (blue-teal range)
    primary: {
      50:  '#e9f6fb',
      100: '#cfeaf6',
      200: '#a4d6ec',
      300: '#74c0e0',
      400: '#4ba8d6',
      500: '#2e90c6',  // main brand
      600: '#1e729f',
      700: '#165a7e',
      800: '#11445f',
      900: '#0b3146',
    },

    // Neutral grays / slate for backgrounds & text
    slate: {
      25:  '#f6f8fb',  // very light bg
      50:  '#f1f4f8',
      100: '#e6eaf1',
      200: '#cfd6e1',
      300: '#b7c1d0',
      700: '#344256',
      800: '#1f2a37',
      900: '#12171f',  // dark bg
    },

    // Status colors
    success: { 500: '#10b981' }, // green
    warning: { 500: '#f59e0b' }, // amber
    danger:  { 500: '#ef4444' }, // red

    // Utility colors
    black: '#0f172a',
    white: '#ffffff',
    transparent: 'transparent',
  },

  // Rounded corners
  radii: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, '2xl': 32 },

  // Spacing scale
  space: { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 7: 28, 8: 32 },

  // Fonts
  fonts: { body: 'System', heading: 'System', mono: 'System' },

  // Font sizes
  fontSizes: { xs: 12, sm: 14, md: 16, lg: 18, xl: 20, '2xl': 24, '3xl': 28 },

  // Line heights
  lineHeights: { sm: 18, md: 22, lg: 26, xl: 30, '2xl': 34 },
} as const;

// -------------------
// Component Themes
// -------------------
// Define how each component looks and behaves across variants and color modes
const components = {
  // Button styles
  Button: {
    theme: {
      baseStyle: { px: '$4', py: '$3', rounded: '$lg' },
      variants: {
        solid: {
          bg: '$primary.600',
          _text: { color: '$white', fontWeight: '600' },
          _pressed: { bg: '$primary.700' },
          _disabled: { opacity: 0.5 },
        },
        outline: {
          bg: 'transparent',
          borderWidth: 1,
          borderColor: '$primary.300',
          _text: { color: '$primary.700', fontWeight: '600' },
          _pressed: { bg: '$primary.50' },
          _dark: {
            borderColor: '$primary.700',
            _text: { color: '$primary.300' },
            _pressed: { bg: '$primary.800' },
          },
        },
        ghost: {
          bg: 'transparent',
          _text: { color: '$primary.700', fontWeight: '600' },
          _pressed: { bg: '$primary.50' },
          _dark: { _text: { color: '$primary.300' }, _pressed: { bg: '$primary.800' } },
        },
      },
      defaultProps: { variant: 'solid' },
    },
  },

  // Box (basic layout container) variants
  Box: {
    theme: {
      variants: {
        screen: { bg: '$slate.25', _dark: { bg: '$slate.900' }, flex: 1 },
        panel:  { bg: '$white', _dark: { bg: '$slate.800' }, p: '$4', rounded: '$xl', shadow: 'sm' },
        card:   { bg: '$slate.25', _dark: { bg: '$slate.900' }, p: '$4', rounded: '$xl', shadow: 'sm' },
      },
    },
  },

  // Text styles
  Text: {
    theme: {
      baseStyle: { color: '$slate.900', _dark: { color: '$white' } },
      variants: {
        muted:   { color: '$slate.700', _dark: { color: '$slate.300' } },
        primary: { color: '$primary.600', _dark: { color: '$primary.300' } },
        danger:  { color: '$danger.500' },
      },
    },
  },

  // Heading styles
  Heading: {
    theme: { baseStyle: { color: '$slate.900', _dark: { color: '$white' }, fontWeight: '700' } },
  },

  // Input fields
  Input: {
    theme: {
      baseStyle: {
        bg: '$white',
        _dark: { bg: '$slate.800' },
        borderWidth: 1,
        borderColor: '$slate.200',
        _dark__borderColor: '$slate.700',
        rounded: '$lg',
        px: '$4',
        py: '$3',
        _focus: { borderColor: '$primary.500' },
      },
    },
  },

  // Badges (small labels/pills)
  Badge: {
    theme: {
      variants: {
        primary: {
          bg: '$primary.100',
          _dark: { bg: '$primary.800' },
          _text: { color: '$primary.700', _dark__color: '$white' },
          rounded: '$lg',
          px: '$3',
          py: '$1',
        },
      },
      defaultProps: { variant: 'primary' },
    },
  },
} as const;

// -------------------
// Config Export
// -------------------
// Create the GlueStack config using tokens + components
export const config = {
  tokens,
  components,
} as const;
