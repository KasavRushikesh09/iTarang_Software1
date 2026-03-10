export default function StatusBadge({ status }: { status: string }) {

const styles:any = {
Uploading: "bg-blue-100 text-blue-700",
Processing: "bg-yellow-100 text-yellow-700",
Verified: "bg-green-100 text-green-700",
Rejected: "bg-red-100 text-red-700",
"Needs Re-upload": "bg-gray-200 text-gray-700"
}

return (

<span className={`px-2 py-1 text-xs rounded-full ${styles[status]}`}>
{status}
</span>

)

}