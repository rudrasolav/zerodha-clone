import React from 'react';

function Team(){
    return(
        <div className='container'>
            <div className='row p-5 mt-1 mb-5'>
                <h1 className='text-center'>People</h1>
            </div>

            <div className='row p-1 mt-1 '>
                <div className='col-6 p-5 text-center'>
                    <img src='media/images/nithinKamath.jpg' alt='kamathimg' style={{borderRadius:"100%", width:"50%"}}></img>
                    <h4 className='mt-4'>Nithin Kamath</h4>
                    <h6 className='text-muted mt-2'>Founder, CEO</h6>
                </div>
                <div className='col-6 p-5' style={{lineHeight:"2", transform:"translateX(-100px)"}}>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    <p>Playing basketball is his zen.</p>
                </div>
            </div>
        </div>
    );
}

export default Team;
