import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';

//imports for lingui
import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { defaultLocale, dynamicActivate } from './i18n';

const queryClient = new QueryClient();

// Dynamically activate the default locale
dynamicActivate(defaultLocale);
console.log(defaultLocale);

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <I18nProvider i18n={i18n}>
            <ChakraProvider >
                <QueryClientProvider client={queryClient}>
                    <App />
                </QueryClientProvider>
            </ChakraProvider>
        </I18nProvider>
    </React.StrictMode>
);
