import { DealerForm } from "@/lib/onboarding/types"

type Props = {
  form: DealerForm
  setForm: React.Dispatch<React.SetStateAction<DealerForm>>
  next: () => void
  back: () => void
}

export default function OwnershipStep({next,back}:Props){

return(

<div className="card">

<h2 className="text-lg font-semibold mb-4">
Ownership Details
</h2>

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