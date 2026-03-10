"use client"

import { useState, useEffect } from "react"

import Stepper from "@/components/onboarding/Stepper"
import SummaryPanel from "@/components/onboarding/SummaryPanel"

import CompanyStep from "@/components/onboarding/CompanyStep"

import { autoSave } from "@/lib/onboarding/autosave"

export default function DealerOnboarding() {

  const [step, setStep] = useState(1)

  const [form, setForm] = useState({
    companyName: "",
    companyType: "",
    gst: "",
    pan: "",
    financeEnabled: false
  })

  function next() {
    setStep((prev) => prev + 1)
  }

  useEffect(() => {

    const interval = setInterval(() => {
      autoSave(form)
    }, 10000)

    return () => clearInterval(interval)

  }, [form])

  return (

    <div className="min-h-screen bg-[#F5F7FA]">


      <div className="max-w-7xl mx-auto px-6 py-8">

        <Stepper step={step} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">

          <div className="lg:col-span-8">

            {step === 1 &&
              <CompanyStep
                form={form}
                setForm={setForm}
                next={next}
              />
            }

          </div>

          <div className="lg:col-span-4">

            <SummaryPanel form={form} step={step} />

          </div>

        </div>

      </div>

    </div>

  )
}