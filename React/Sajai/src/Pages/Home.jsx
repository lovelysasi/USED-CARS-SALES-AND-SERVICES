import { Button } from 'flowbite-react';
import React from 'react';

const Home = () => {
    return (
        <div>
            {/* Background image section — ends right after the box image */}
            <div
                style={{ backgroundImage: "url('/bg.jpg')" }}
                className="bg-cover bg-center bg-no-repeat min-h-screen relative"
            >
                <div style={{
                    width: '520px',
                    height: '400px',
                    backgroundColor: '#800000',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '0px',
                    position: 'absolute',
                    top: '400px',
                    left: '1000px'
                }}>
                    <h1 style={{ fontSize: '25px', color: 'white', fontWeight: 'bold', position: 'absolute', marginRight: '200px', marginBottom: '300px' }}>Featured Capability</h1>
                    <h1 style={{ fontSize: '30px', color: 'white', fontWeight: 'bold', position: 'absolute', marginBottom: '180px', marginRight: '220px' }}>JUMBO BOXES</h1>
                    <h2 style={{ fontSize: '20px', color: 'white', position: 'absolute', marginLeft: '45px', marginTop: '35px' }}>
                        At Acme Corrugated Box, we've always specialized in delivering durable,
                        high-capacity jumbo boxes for oversized, heavy,
                        or uniquely shaped goods. Thanks to our brand new,
                        state-of-the-art machine, we're taking these capabilities to new heights.</h2>
                    <Button style={{ position: 'absolute', marginTop: '300px', marginRight: '300px' }}>LEARN MORE  </Button>
                </div>

                <h2 style={{ fontSize: '50px', fontWeight: 'bold', color: 'white', marginLeft: '150px', position: 'relative', top: '60px' }}>
                    Our Boxes Mean
                    <br></br>
                    Business</h2>
                <h1 style={{ fontSize: '25px', color: 'white', marginLeft: '150px', position: 'relative', top: '50px' }}>
                    You need custom corrugated packaging with quick<br></br> turnarounds.
                    Acme Corrugated Box's industry leading<br></br> corrugated solutions come backed by the best customer </h1>
                <Button style={{ marginLeft: '160px', marginTop: '90px' }}>LEARN MORE  </Button>
                <img src='/box.jpg' alt='box' className="absolute top-100 left-150 w-100 h-100" />
            </div>

            <div className="relative w-full h-175 overflow-hidden">
                <video
                    src="/back.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                        marginTop: '100px', marginLeft: '100px',
                        width: "35cm",
                        height: "15cm",
                        objectFit: "cover",
                    }}
                />


                <div className="absolute bottom-0 right-0 w-137.5 max-w-[90vw] bg-white shadow-xl" style={{marginBottom:'150px'}}>
                    <div className="px-10 py-8" >
                        <p className="text-sm font-semibold text-gray-500 mb-3">About Us</p>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">
                            Unpack Our <span className="text-[#800000]">Rich History</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Acme Corrugated Box dates back to 1918, when Edward J. Cohen began
                            selling paper products on the streets of Philadelphia.
                        </p>
                    </div>
                    <div style={{ backgroundColor: '#800000' }} className="px-10 py-4">
                        <button className="border border-white text-white font-bold text-sm px-5 py-2 tracking-wide hover:bg-white hover:text-[#800000] transition-colors inline-flex items-center gap-2">
                            READ OUR STORY <span className="text-lg leading-none">+</span>
                        </button>
                    </div>
                </div>
            </div>
            <h1 style={{fontSize:'25px', color:'black', marginLeft:'80px'}}>Our Capabilities</h1>
            <h1 style={{fontSize:'40px', color:'grey', marginLeft:'80px'}}>Not Just Box Makers.<span style={{color:'black'}}>True Partners</span></h1>
            <p style={{marginLeft:'80px',fontSize:'18px'}}>We design, manufacture, test, track, and deliver the exact box you need – and find ways to bring value to your business as we work.</p>
             <button className="border border-white text-white font-bold text-sm px-5 py-2 tracking-wide hover:bg-white hover:text-[#800000] transition-colors inline-flex items-center gap-2">
                            READ OUR STORY <span className="text-lg leading-none">+</span>
                        </button>
        </div>
    );
};

export default Home;