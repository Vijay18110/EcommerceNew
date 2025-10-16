import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './Redux/Store.js'
import { ToastContainer, Zoom } from 'react-toastify'
import "@progress/kendo-theme-default/dist/all.css";
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
    <ToastContainer
      position="top-center"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      draggable
      theme="colored"
      transition={Zoom} // 🔥 
      className="custom-toast"
    />
  </StrictMode>,
)
