import React from 'react';

function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}){
    return(
        <div className='container mt-5'>
            <div className='row mt-5'>
                <div className='col-4 p-5'>
                    <img src={imageURL} alt='alternateimage'></img>
                </div>
                <div className='col-3'></div>
                <div className='col-4 p-5 mt-5'>
                    <h1 className='mb-4 fs-3'>{productName}</h1>
                    <p style={{lineHeight:"2"}}>{productDescription}</p>
                    <div>
                        <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo &nbsp;<i className="fa-solid fa-arrow-right-long" style={{color: "rgb(21, 126, 209)"}}></i></a>
                        <a href={learnMore} style={{marginLeft:"60px", textDecoration:"none"}}>Learn More &nbsp;<i className="fa-solid fa-arrow-right-long" style={{color: "rgb(21, 126, 209)"}}></i></a>
                    </div>
                    
                    <div className='mt-4'>
                        <a href={googlePlay}><img src='media/images/googlePlayBadge.svg' alt='alterimage'></img></a>
                        <a href={appStore}><img src='media/images/appstoreBadge.svg' style={{marginLeft:"20px"}} alt='alternativeimage'></img></a>
                    </div>
                </div>
                <div className='col-1'></div>
            </div>
        </div>
    );
}

export default LeftSection;
