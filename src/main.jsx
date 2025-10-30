 
import { createRoot } from 'react-dom/client' 
import App from './App.jsx'
import './index.css'
import { GoogleOAuthProvider } from '@react-oauth/google'

const clientId="56084611208-voq0rhlu5dkjt9fcp05mbvne5c0t277t.apps.googleusercontent.com"
createRoot(document.getElementById('root')).render(
    <GoogleOAuthProvider clientId={clientId}>
        <App /> 
    </GoogleOAuthProvider>
)
