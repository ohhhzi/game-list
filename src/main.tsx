import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider, createSystem, defaultConfig } from '@chakra-ui/react';
import { ColorModeProvider } from './components/ui/color-mode'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import router from './services/routes';
import { RouterProvider } from 'react-router-dom';

// 保留你原来的system配置
const system = createSystem(defaultConfig);

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    {/* 官方要求：ColorModeProvider 包裹 ChakraProvider */}
    <ColorModeProvider>
      <ChakraProvider value={system}>
        <QueryClientProvider client={new QueryClient()}>
          <RouterProvider router={router} />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </ChakraProvider>
    </ColorModeProvider>
  </React.StrictMode>
);