import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {

const body = await req.json()

console.log("Agreement Request:", body)

// Call Signzy API here

return NextResponse.json({
status: "agreement_sent"
})

}