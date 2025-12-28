import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/auth-context.tsx'
import { QueryClient, QueryClientProvider, QueryCache } from '@tanstack/react-query' 
import App from './App.tsx'
import './index.css'

// יצירת ה-Client עם הגדרות גלובליות לשגיאות
const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error: any) => {
      // אם השגיאה היא 404 (מכל קומפוננטה שהיא)
      if (error?.response?.status === 404 || error?.status === 404) {
        // ניווט לדף 404 - שימוש ב-window.location כי אנחנו מחוץ לקומפוננטת React
        window.location.href = '/404';
      }
    },
  }),
  defaultOptions: {
    queries: {
      // מונע ניסיונות חוזרים (Retries) במקרה של 404 כדי לא להעמיס על השרת
      retry: (failureCount, error: any) => {
        if (error?.response?.status === 404) return false;
        return failureCount < 2; // לשגיאות אחרות, נסה פעמיים
      },
      // הגדרה גלובלית לזמן שהמידע נחשב "טרי"
      staleTime: 1000 * 60 * 5, 
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
)