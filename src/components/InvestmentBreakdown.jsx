"use client"

import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function InvestmentBreakdown({invested,returns}){

const data=[
{ name:"Invested Amount", value:invested },
{ name:"Returns", value:returns }
]

return(

<div style={{width:"100%",height:300}}>

<h2 style={{textAlign:"center",marginTop:"30px"}}>

Investment Breakdown

</h2>

<ResponsiveContainer>

<PieChart>

<Pie
data={data}
dataKey="value"
nameKey="name"
outerRadius={100}
label
/>

<Tooltip/>

<Legend/>

</PieChart>

</ResponsiveContainer>

</div>

)

}