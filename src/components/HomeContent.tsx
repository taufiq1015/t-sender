"use client"

import { useState } from "react"
import AirdropForm from "@/components/AirdropForm"
import { useAccount } from "wagmi"

export default function HomeContent() {

    return (
        <div>
            <AirdropForm />
        </div>
    )
}