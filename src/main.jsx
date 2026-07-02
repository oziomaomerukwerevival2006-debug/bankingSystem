import React from 'react'
import ReactDOM from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { store, persistor} from './app/store'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { PersistGate  } from 'redux-persist/integration/react'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
        <App/>
        <Toaster
        position='top-right'
        gutter={8}
        toastOptions={{
          duration: 4000,
          style: {
            background: '#0A2540',
            color: 'fff',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            padding: '14px 18px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 8px 32px rgba(10, 37, 64, 0.3)'
          },
          success: {
            iconTheme: {primary: '#00C853', secondary: '#0A2540'},
          }, 
          error: {
            iconTheme: {primary: '#EF4444', secondary: '#fff'},
            style: {
              background: '#1a0a0a',
              border: '1px solid rgba(239, 68, 68, 0.3)'
            }
          }
        }}
        />
        </BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </PersistGate>
   </Provider>
  </React.StrictMode>,
)