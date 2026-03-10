"use client"

import { useState } from "react"
import StatusBadge from "./StatusBadge"

export default function UploadCard({
title,
hint,
onUpload
}: any) {

const [file, setFile] = useState<File | null>(null)
const [progress, setProgress] = useState(0)
const [status, setStatus] = useState("Uploading")

function handleFile(e: any) {

const f = e.target.files[0]

if (!f) return

setFile(f)
setStatus("Uploading")

let p = 0

const interval = setInterval(() => {

p += 20
setProgress(p)

if (p >= 100) {

clearInterval(interval)

setStatus("Processing")

setTimeout(() => {
setStatus("Verified")
}, 1000)

}

}, 200)

onUpload(f)

}

return (

<div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:border-[#1F5C8F] transition">

<div className="flex justify-between items-start mb-3">

<div>
<p className="font-medium text-sm">{title}</p>
<p className="text-xs text-gray-400">{hint}</p>
</div>

{file && <StatusBadge status={status} />}

</div>

<label className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-lg py-6 text-gray-500 text-sm hover:border-[#1F5C8F]">

<span className="text-xl">⬆</span>
<span>Drag file or click to upload</span>

<input
type="file"
className="hidden"
onChange={handleFile}
/>

</label>

{file && (

<div className="mt-4">

<div className="flex justify-between text-xs mb-1">

<span>{file.name}</span>
<span>{progress}%</span>

</div>

<div className="w-full bg-gray-200 rounded-full h-2">

<div
className="bg-[#1F5C8F] h-2 rounded-full"
style={{ width: `${progress}%` }}
/>

</div>

</div>

)}

</div>

)

}