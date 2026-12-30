import React from 'react';

function Awards(){
    return(
        <div className='container mt-5'>
            <div className='row gx-5'>
                <div className='col-6 p-5'>
                    <img src='media/images/largestBroker.svg' alt='largestBroker' className='img-fluid'></img>
                </div>
                <div className='col-6 p-5 mt-1'>
                    <h1>Largest stock broker in India</h1>
                    <p className='mb-5'>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                               <li>Future and Options</li>
                               <br></br>
                               <li>Commodities derivatives</li>
                               <br></br>
                               <li>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li>Stocks & IPOs</li>
                                <br></br>
                                <li>Direct mutual funds</li>
                                <br></br>
                                <li>Bonds and </li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' alt='pressLogos' style={{width:"90%"}}></img>
                </div>
            </div>
        </div>
    );
}

export default Awards;
