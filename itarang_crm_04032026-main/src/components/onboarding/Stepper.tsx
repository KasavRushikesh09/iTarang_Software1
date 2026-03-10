const steps=[
"Company",
"Documents",
"Ownership",
"Finance",
"Agreement",
"Review"
]

export default function Stepper({step}:{step:number}){

return(

<div className="flex justify-between items-center relative">

<div className="absolute top-4 left-0 right-0 h-[2px] bg-gray-200"/>

{steps.map((label,i)=>{

const s=i+1

return(

<div key={i} className="flex flex-col items-center relative z-10">

<div
className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition
${step>=s
?"bg-[#1F5C8F] text-white"
:"bg-gray-200 text-gray-600"}`}
>
{s}
</div>

<span className="text-xs mt-2 text-gray-600">
{label}
</span>

</div>

)

})}

</div>

)

}