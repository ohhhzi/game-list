import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const customConfig = defineConfig({
  theme: {
    semanticTokens: {
      colors: {
        'bg.canvas': {
          value: {
            _light: '#ffffff',
            _dark: '#121212',
          },
        },
        'fg.text': {
          value: {
            _light: '#1e293b',
            _dark: '#f8fafc',
          },
        },
        'brand.primary': {
          value: {
            _light: '#5066ff',
            _dark: '#4356e3',
          },
        },
      },
    },
    
  },
});

export const system = createSystem(defaultConfig, customConfig);