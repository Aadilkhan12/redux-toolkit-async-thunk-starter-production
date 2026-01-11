import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import { store } from './store.js'

/**
 * APP ENTRY POINT
 * 
 * Provider wraps the entire app to make Redux store
 * available to all components via useSelector and useDispatch
 */

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
