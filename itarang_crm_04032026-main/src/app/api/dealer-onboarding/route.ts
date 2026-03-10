import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { dealerOnboardings } from "@/lib/db/schema"
import { nanoid } from "nanoid"

export async function POST(req: Request) {

const body = await req.json()

const id = "REG-" + nanoid()

await db.insert(dealerOnboardings).values({

id,

business_name: body.business_name,
owner_name: body.owner_name,

email: body.email,
phone: body.phone,

gstin: body.gstin,
pan: body.pan,

address: body.address,

signzy_status: "pending"

})

return NextResponse.json({

success: true,
dealer_id: id

})

}