export default function SummaryPanel({form,step}:any){

const progress=Math.round((step/6)*100)

return(

<div className="space-y-5">

<div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

<h3 className="font-semibold text-gray-800 mb-3">
Application Progress
</h3>

<div className="w-full bg-gray-200 rounded-full h-2 mb-2">

<div
className="bg-[#1F5C8F] h-2 rounded-full"
style={{width:`${progress}%`}}
/>

</div>

<p className="text-sm text-gray-500">
Completion: {progress}%
</p>

</div>

<div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

<h3 className="font-semibold text-gray-800 mb-2">
Application Status
</h3>

<span className="px-3 py-1 text-xs bg-gray-100 rounded-full">
Draft
</span>

</div>

<div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

<h3 className="font-semibold text-gray-800 mb-2">
Company Details
</h3>

<p className="text-sm text-gray-500">
Company: {form.companyName || "Not added"}
</p>

<p className="text-sm text-gray-500">
GST: {form.gst || "Pending"}
</p>

</div>

<div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

<h3 className="font-semibold text-gray-800 mb-2">
Finance Enablement
</h3>

<p className="text-sm text-gray-500">
{form.financeEnabled?"Enabled":"Not Selected"}
</p>

</div>

</div>

)

}