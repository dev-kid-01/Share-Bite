import React, { useEffect, createContext, useReducer, useContext } from 'react'
import { BrowserRouter, Route, Switch, useLocation } from 'react-router-dom'
import NavBar from './components/topbar'
import Landing from './components/screens/landing'
import Home from './components/screens/feed'
import Profile from './components/screens/profile'
import Signin from './components/screens/signin'
import Signup from './components/screens/signup'
import ForgotPassword from './components/screens/forgotpassword'
import GuestFeed from './components/screens/guestfeed'
import CreatePost from './components/screens/createpost'
import { reducer, initialState } from './reducers/userReducer'
import './index.css'
import './App.css'

export const usercontext = createContext()

// Scroll to top helper on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const Routing = () => {
  const { dispatch } = useContext(usercontext)

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user")
      if (storedUser) {
        const parsed = JSON.parse(storedUser)
        dispatch({ type: "USER", payload: parsed })
      }
    } catch (err) {
      console.error("Failed to parse stored user:", err)
      localStorage.clear()
    }
  }, [dispatch])

  return (
    <Switch>
      <Route exact path="/" component={Landing} />
      <Route exact path="/feed" component={Home} />
      <Route exact path="/guestfeed" component={GuestFeed} />
      <Route exact path="/signin" component={Signin} />
      <Route exact path="/signup" component={Signup} />
      <Route exact path="/forgot-password" component={ForgotPassword} />
      <Route exact path="/createpost" component={CreatePost} />
      <Route exact path="/profile" component={Profile} />
      {/* Fallback to Landing */}
      <Route component={Landing} />
    </Switch>
  )
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <usercontext.Provider value={{ state, dispatch }}>
      <BrowserRouter>
        <ScrollToTop />
        <NavBar />
        <Routing />
      </BrowserRouter>
    </usercontext.Provider>
  )
}

export default App
