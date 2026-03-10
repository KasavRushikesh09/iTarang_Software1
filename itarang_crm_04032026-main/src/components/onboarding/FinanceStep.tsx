import { DealerForm } from "@/lib/onboarding/types"

type Props = {
  form: DealerForm
  setForm: React.Dispatch<React.SetStateAction<DealerForm>>
  next: () => void
  back: () => void
}

export default function FinanceStep({form,setForm,next,back}:Props){

return(

<div className="card">

<h2 className="text-lg font-semibold mb-4">
Finance Enablement
</h2>

<button
className="btn-primary"
onClick={()=>{
setForm({...form,financeEnabled:true})
next()
}}
>
Enable Finance
</button>

<button
className="btn-secondary ml-4"
onClick={()=>{
setForm({...form,financeEnabled:false})
next()
}}
>
Skip
</button>

<div className="mt-6">

<button onClick={back} className="btn-secondary">
Back
</button>

</div>

</div>

)

}