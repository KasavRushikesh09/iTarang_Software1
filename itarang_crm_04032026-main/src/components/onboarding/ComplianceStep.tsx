import UploadCard from "./UploadCard"

export default function ComplianceStep({
form,
setForm,
next,
back
}:any){

return(

<div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

<h2 className="text-lg font-semibold mb-6">
Financial & Compliance Documents
</h2>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

<UploadCard
title="Last 3 Years Company Income Tax Returns (ITR)"
hint="Accepted format: PDF • Max 10MB"
onUpload={(file:any)=>setForm({...form, itr:file})}
/>

<UploadCard
title="Last 3 Months Company Bank Statement"
hint="Accepted format: PDF/XLS • Max 10MB"
onUpload={(file:any)=>setForm({...form, bank:file})}
/>

<UploadCard
title="4 Undated Cheques"
hint="Accepted format: Image/PDF • Max 5MB"
onUpload={(file:any)=>setForm({...form, cheques:file})}
/>

<UploadCard
title="Passport Size Photograph"
hint="Accepted format: JPG/PNG • Max 2MB"
onUpload={(file:any)=>setForm({...form, photo:file})}
/>

<UploadCard
title="Udyam Registration Certificate"
hint="Accepted format: PDF • Max 5MB"
onUpload={(file:any)=>setForm({...form, udyam:file})}
/>

</div>

<div className="flex justify-between mt-8">

<button
onClick={back}
className="px-6 py-3 border rounded-lg hover:bg-gray-50"
>
Back
</button>

<button
onClick={next}
className="px-6 py-3 bg-[#1F5C8F] text-white rounded-lg hover:bg-[#173F63]"
>
Continue →
</button>

</div>

</div>

)

}