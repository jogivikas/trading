import React from 'react'

export default function Pricing() {
    return (
     <div className='container p-5'>
        <div className='row p-5'>
            <div className='col-4'>
                <h1 className='mb-3 mt-5 fs-2'> Unbeatable pricing</h1>
                <p className='text-muted'> We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
            <a href=''style={{textDecoration:"none"}}>see pricing <i class="fa-solid fa-arrow-right"></i></a> 
            </div>
          
            <div className='col-6'>
                <div className='row mt-5'>
                    <div className='col-2'></div>
                      <div className='col-1'></div>
                    <div className='col-3'>

<img src='media\images\pricingEquity.svg' alt='' style={{fontSize:"50px"}}/>
<p className='text-muted'> Free account opening</p>
                    </div>
                    <div className='col-3'>

<img src='media\images\pricingEquity.svg' alt='' style={{fontSize:"50px"}}/>
<p className='text-muted'> Free equity delivery
and direct mutual funds</p>
                    </div><div className='col-3'>

<img src='media\images\other-trades.svg' alt='' style={{fontSize:"50px"}}/>
<p className='text-muted'> Intraday and
F&O</p>
                    </div>
                      

                </div>
            </div>
        </div>

     </div>
    )
}
