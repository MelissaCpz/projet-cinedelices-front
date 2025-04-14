import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './assets/index.css'
import './assets/reset.css'
import App from './components/App/App'




createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
   
)
