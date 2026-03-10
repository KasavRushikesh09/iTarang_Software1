import UploadCard from "./UploadCard"

export default function CompanyStep({form,setForm,next}:any){

return(

<div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

<h2 className="text-lg font-semibold mb-6">
Business Details
</h2>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4">

<input
className="border rounded-lg px-4 py-3"
placeholder="Company Name"
value={form.companyName}
onChange={(e)=>setForm({...form,companyName:e.target.value})}
/>

<select
className="border rounded-lg px-4 py-3"
value={form.companyType}
onChange={(e)=>setForm({...form,companyType:e.target.value})}
>

<option value="">Company Type</option>
<option>Sole Proprietorship</option>
<option>Partnership Firm</option>
<option>Private Limited Firm</option>

</select>

<input
className="border rounded-lg px-4 py-3 md:col-span-2"
placeholder="Company Address"
value={form.address}
onChange={(e)=>setForm({...form,address:e.target.value})}
/>

<input
className="border rounded-lg px-4 py-3"
placeholder="GST Number"
value={form.gst}
onChange={(e)=>setForm({...form,gst:e.target.value})}
/>

<input
className="border rounded-lg px-4 py-3"
placeholder="Company PAN Number"
value={form.pan}
onChange={(e)=>setForm({...form,pan:e.target.value})}
/>

</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<UploadCard
label="Upload GST Certificate"
onUpload={(file:any)=>setForm({...form,gstFile:file})}
/>

<UploadCard
label="Upload Company PAN"
onUpload={(file:any)=>setForm({...form,panFile:file})}
/>

</div>

<button

onClick={next}

className="mt-6 px-6 py-3 bg-[#1F5C8F] text-white rounded-lg hover:bg-[#173F63] transition"

>

Continue →

</button>

</div>

)

}