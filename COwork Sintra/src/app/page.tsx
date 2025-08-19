'use client'

import { useState } from 'react'
import ContactForm from '@/components/ContactForm'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

export default function Home() {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)

  const handleFormSubmit = async (formData: any) => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsFormSubmitted(true)
      } else {
        throw new Error('Failed to submit form')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting your form. Please try again.')
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <Pricing />
      <ContactForm onSubmit={handleFormSubmit} isSubmitted={isFormSubmitted} />
      <Footer />
    </main>
  )
}
