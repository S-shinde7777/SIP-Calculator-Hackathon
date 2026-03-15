"use client"

import { useState } from "react"
import WealthChart from "./WealthChart"
import InvestmentBreakdown from "./InvestmentBreakdown"

export default function SIPCalculator(){

const [monthly,setMonthly]=useState("")
const [rate,setRate]=useState("")
const [years,setYears]=useState("")
const [stepup,setStepup]=useState("")
const [inflation,setInflation]=useState("")

const [result,setResult]=useState(null)
const [chartData,setChartData]=useState([])
const [invested,setInvested]=useState(0)
const [returns,setReturns]=useState(0)
const [realValue,setRealValue]=useState(0)

function calculate(){

const P=parseFloat(monthly)
const r=parseFloat(rate)/100/12
const stepRate=parseFloat(stepup)/100 || 0
const totalYears=parseFloat(years)
const inflationRate=parseFloat(inflation)/100 || 0

if(!P || !r || !totalYears){

alert("Please fill all required fields")

return

}

let yearly=[]
let currentSIP=P
let total=0

for(let i=1;i<=totalYears;i++){

for(let m=1;m<=12;m++){

total=(total+currentSIP)*(1+r)

}

yearly.push(Number(total.toFixed(0)))

currentSIP=currentSIP*(1+stepRate)

}

const investedAmount=P*12*totalYears
const returnAmount=total-investedAmount

const inflationAdjusted = total / Math.pow(1+inflationRate,totalYears)

setChartData(yearly)
setResult(total.toFixed(2))
setInvested(investedAmount)
setReturns(returnAmount)
setRealValue(inflationAdjusted.toFixed(2))

}

return(

<div className="p-6 max-w-xl mx-auto">

<h1 className="text-3xl font-bold mb-6 text-center">

Smart SIP Investment Calculator

</h1>

<input
className="border p-2 w-full mb-3"
placeholder="Monthly Investment (₹)"
value={monthly}
onChange={(e)=>setMonthly(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Expected Annual Return (%)"
value={rate}
onChange={(e)=>setRate(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Investment Duration (Years)"
value={years}
onChange={(e)=>setYears(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Annual Step-Up (%)"
value={stepup}
onChange={(e)=>setStepup(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Expected Inflation (%)"
value={inflation}
onChange={(e)=>setInflation(e.target.value)}
/>

<button
onClick={calculate}
className="bg-blue-600 text-white px-4 py-2 w-full"
>

Calculate

</button>

{result && (

<div className="mt-6 text-center">

<h2 className="text-xl font-semibold">

Future Value

</h2>

<p className="text-2xl mt-2">

₹ {result}

</p>

<h2 className="text-xl font-semibold mt-4">

Inflation Adjusted Value

</h2>

<p className="text-xl mt-2 text-red-600">

₹ {realValue}

</p>

</div>

)}

{chartData.length>0 && (

<WealthChart dataPoints={chartData}/>

)}

{result && (

<InvestmentBreakdown invested={invested} returns={returns}/>

)}

<p className="text-xs text-gray-500 mt-8 text-center">

This tool has been designed for information purposes only.
Actual results may vary depending on various factors involved in capital market.
Investor should not consider above as a recommendation for any schemes of HDFC Mutual Fund.
Past performance may or may not be sustained in future and is not a guarantee of any future returns.

</p>

</div>

)

}