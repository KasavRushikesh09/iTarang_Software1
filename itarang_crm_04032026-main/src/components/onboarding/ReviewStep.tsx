import { DealerForm } from "@/lib/onboarding/types"

type Props = {
  form: DealerForm
  back: () => void
}

export default function ReviewStep({form,back}:Props){

return(

<div className="card">

<h2 className="text-lg font-semibold mb-4">
Review Application
</h2>

<p>Company: {form.companyName}</p>
<p>Finance Enabled: {form.financeEnabled ? "Yes" : "No"}</p>

<div className="mt-6">

<button onClick={back} className="btn-secondary">
Back
</button>

<button className="btn-primary ml-3">
Submit Application
</button>

</div>

</div>

)

}