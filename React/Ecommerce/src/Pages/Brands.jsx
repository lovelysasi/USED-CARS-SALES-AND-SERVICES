import React from 'react';
import Bybrand from './Bybrand';

const Brands = ({ obj, Setobj, count, Setcount }) => {

    const phones = obj.filter(item => item.type === "phone");
    const laptops = obj.filter(item => item.type === "laptop");

    return (
        <div>
            <h2 style={{ marginLeft: "10px" }}>Phones</h2>
            <div style={{ display: "flex", gap: "10px", padding: "0px" }}>
                {phones.map(item => (
                    <Bybrand
                        key={item.id}
                        item={item}
                        count={count}
                        Setcount={Setcount}
                    />
                ))}
            </div>
            <h2 style={{ marginLeft: "10px" }}>Laptops</h2>
            <div style={{ display: "flex", gap: "10px", padding: "20px" }}>
                {laptops.map(item => (
                    <Bybrand
                        key={item.id}
                        item={item}
                        count={count}
                        Setcount={Setcount}
                    />
                ))}
            </div>

        </div>


    );
};

export default Brands;