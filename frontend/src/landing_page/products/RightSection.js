import React from 'react';

function RightSection({imageURL, productName, productDescription, learnMore}){
    return(
        <div className='container mt-5'>
            <div className='row mt-5'>
                <div className='col-6 p-5 mt-5' style={{transform:"translateY(80px)"}}>
                    <h1 className='mb-4 fs-3'>{productName}</h1>
                    <p style={{lineHeight:"2"}}>{productDescription}</p>
                    <div>
                        <a href={learnMore} style={{textDecoration:"none"}}>Learn More &nbsp;<i className="fa-solid fa-arrow-right-long" style={{color: "rgb(21, 126, 209)"}}></i></a>
                    </div>
                </div>
                <div className='col-6'>
                    <img src={imageURL} alt='alternateimage'></img>
                </div>
            </div>
        </div>
    );
}

export default RightSection;