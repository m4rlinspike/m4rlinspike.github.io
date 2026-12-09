import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import VaultWriteupPage from './pages/VaultWriteupPage'
import WriteupPage from './pages/WriteupPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<AboutPage />} />
        <Route path="/vault" element={<HomePage />} />
        <Route path="/vault/:category" element={<CategoryPage />} />
        <Route path="/vault/:category/:slug" element={<VaultWriteupPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/writeups/:slug" element={<WriteupPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}
