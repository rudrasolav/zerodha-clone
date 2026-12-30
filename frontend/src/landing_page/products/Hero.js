import React from 'react';

function Hero(){
    return(
        <div className='container mb-5 border-bottom'>
            <div className='row text-center mt-5 p-3'>
                <h2>Zerodha Products</h2>
                <h3 className='text-muted mt-3 fs-4'>Sleek, modern, and intuitive trading platforms</h3>
                <p className='mt-3 mb-5'>Check out our <a href='/' style={{textDecoration: "none"}}>investment offerings <i className="fa-solid fa-arrow-right-long" style={{color: "rgb(21, 126, 209)"}}></i></a></p>
            </div>
        </div>
    );
}

export default Hero;