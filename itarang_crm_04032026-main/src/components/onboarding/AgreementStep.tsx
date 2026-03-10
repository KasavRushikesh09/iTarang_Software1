import { DealerForm } from "@/lib/onboarding/types"

type Props = {
  form: DealerForm
  setForm: React.Dispatch<React.SetStateAction<DealerForm>>
  next: () => void
  back: () => void
}

export default function AgreementStep({next,back}:Props){

return(

<div className="card">

<h2 className="text-lg font-semibold mb-4">
Dealer Agreement
</h2>

<p className="text-sm text-gray-500">
Generate agreement via Signzy
</p>

<div className="flex gap-3 mt-6">

<button onClick={back} className="btn-secondary">
Back
</button>

<button onClick={next} className="btn-primary">
Next
</button>

</div>

</div>

)

}