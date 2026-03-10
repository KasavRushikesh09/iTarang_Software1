import React from "react"

export default function DealerLayout({
  children,
}: {
  children: React.ReactNode
}) {

return (

<div className="min-h-screen bg-[#F5F7FA]">

<header className="bg-white border-b border-[#E3E8EF] sticky top-0 z-50">

<div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

<div>

<h1 className="text-xl font-semibold text-[#173F63]">
Dealer Onboarding
</h1>

<p className="text-sm text-gray-500">
Complete your business verification and finance enablement
</p>

</div>

<div className="flex items-center gap-4">

<span className="text-sm text-gray-500">
Saved ✓
</span>

<span className="px-3 py-1 text-xs bg-gray-100 rounded-full">
Draft
</span>

</div>

</div>

</header>

<main className="max-w-7xl mx-auto px-6 py-8">
{children}
</main>

</div>

)

}