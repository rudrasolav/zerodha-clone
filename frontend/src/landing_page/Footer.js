import React from 'react';

function Footer(){
    return(
        <footer style={{backgroundColor:"rgb(250, 250 , 250)"}}>
            <div className='container border-top mt-5'>
                <div className='row mt-5'>
                    <div className='col-3'>
                        <img src='media/images/logo.svg' alt='logoimg' style={{width:"50%"}}></img>
                        <p className='py-3'>&copy; 2010-2026, Zerodha Broking Ltd. <br></br> All rights reserved.</p>
                    </div>
                    <div className='col-3' style={{transform:"translateX(50px)"}}>
                        <p>Company</p>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>About</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Products</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Pricing</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Referral programme</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Careers</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Zerodha tech</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Press & media</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2", lineHeight:"2"}} className='text-muted'>Zerodha cares(CSR)</a>
                        <br></br>
                    </div>
                    <div className='col-3' style={{transform:"translateX(30px)"}}>
                        <p>Support</p>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Contact</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Support portal</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Z-Connect blog</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>List of Charges</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Downloads & resources</a>
                        <br></br>
                    </div>
                    <div className='col-3' style={{transform:"translateX(20px)"}}>
                        <p>Account</p>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Open an account</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>Fund transfer</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>60-day challenge</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>NRI Demat Account</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>60-day challenge</a>
                        <br></br>
                        <a href='/' style={{textDecoration:"none", color:"#000000", lineHeight:"2"}} className='text-muted'>HUF Demat</a>
                        <br></br>
                    </div>
                </div>
                <div className='mt-5 text-small text-muted' style={{fontSize: "12px"}}>
                    <p style={{lineHeight:"1.7"}}>Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>
                    <p style={{lineHeight:"1.7"}}>Procedure to file a complaint on SEBI SCORES/SMARTODR: Register on SCORES portal & SMARTODR. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of grievances</p>
                    <p style={{lineHeight:"1.7"}}>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>
                    <p style={{lineHeight:"1.7"}}>Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
