import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useStore } from './lib/store.js'
import Layout from './components/layout/Layout.jsx'
import WelcomePage from './pages/WelcomePage.jsx'
import LearnPage from './pages/LearnPage.jsx'
import GamePage from './pages/GamePage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import StoryPage from './pages/StoryPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import Toast from './components/ui/Toast.jsx'
import XPPop from './components/animations/XPPop.jsx'

export default function App() {
  const name  = useStore(s=>s.name)
  const toast = useStore(s=>s.toast)
  if (!name) return (<><WelcomePage/><Toast toast={toast}/></>)
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/"          element={<Navigate to="/learn" replace/>}/>
          <Route path="/learn"     element={<LearnPage/>}/>
          <Route path="/game"      element={<GamePage/>}/>
          <Route path="/dashboard" element={<DashboardPage/>}/>
          <Route path="/story"     element={<StoryPage/>}/>
          <Route path="/settings"  element={<SettingsPage/>}/>
          <Route path="*"          element={<Navigate to="/learn" replace/>}/>
        </Routes>
      </Layout>
      <Toast toast={toast}/>
      <XPPop/>
    </>
  )
}
