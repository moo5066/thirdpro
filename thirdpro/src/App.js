import { useState } from "react"

export default function App() {
    return(
        <div>

        <TipCalculator/>

 </div>
    )
}


function TipCalculator () {
const[bill,setBill]=useState("")
const [parecentage1,setparecentage1]=useState("")
const [parecentage2,setparecentage2]=useState("")
const tip=bill*((parecentage1+parecentage2)/2/100)

function handleReset() {
    setBill("")
    setparecentage1(0)
    setparecentage2(0)
}


    return(
        <div>
   <BillInput bill={bill} onSetBill={setBill}/>
   <SelectPeresentage parecentage={parecentage1} onSelect={setparecentage1}>How did you like the service</SelectPeresentage>
   <SelectPeresentage parecentage={parecentage2} onSelect={setparecentage2}>How did your freind like the service</SelectPeresentage>

   {bill>0 && (
    <>
   <Output bill={bill} tip={tip}/>
   <Reset onReset={handleReset}/>
   </>
      )}

   </div>
    )
}


function BillInput({bill,onSetBill}) {
    return(
        <div>
            <label>How much is the bill?</label>
            <input type="text" placeholder="bill value" value={bill} onChange={e=> onSetBill(Number(e.target.value))}/>
        </div>
    )
}


function SelectPeresentage({children ,parecentage,onSelect}) {
    return(
        <div>
<label>{children}</label>
<select value={parecentage} onChange={(e)=>onSelect(Number(e.target.value))}>
<option value="0">Dissitisfaied (0%)</option>
<option value="5">it was ok (5%)</option>
<option value="10">it was good (10%)</option>
<option value="20">absulitly amizing (20%)</option>
</select>
</div>
    )
}



function Output({bill ,tip}) {

    return(
        <h3>you Pay {tip} (${bill} + ${tip} tip)</h3>
    )


}



function Reset({onReset}) {
    return(
        <button onClick={onReset}>Reset</button>
    )
}