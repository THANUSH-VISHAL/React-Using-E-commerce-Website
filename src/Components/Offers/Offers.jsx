import React from 'react'
import "./Offers.css"
import exclusive_image from "../Assets/exclusive_image.png"
const Offers = () => {
    return (
        <div className="offers">
            <div className="offers-left">
                <div className="offers1">
                    <h1>Exclusive</h1>
                    <h1>Offers For you</h1><br/>
                    <p>ONLY ON BEST SELLERS PRODUCTS</p>
                    <button>Check Now</button>
                </div>
            </div>
            <div className="offers-right">
                <img src={exclusive_image} alt="" />
            </div>
        </div>
    )
}

export default Offers;

