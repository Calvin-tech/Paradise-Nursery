import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from './CartSlice';

// Import images from src/assets/images/
import snakePlantImg from '../assets/images/pexels-43381756-7462760.jpg';
import spiderPlantImg from '../assets/images/pexels-bruno-mattos-2148523065-30190587.jpg';
import peaceLilyImg from '../assets/images/pexels-cottonbro-4505144.jpg';
import aloeVeraImg from '../assets/images/pexels-daniel-zabinski-2151650935-32069555.jpg';
import bostonFernImg from '../assets/images/pexels-fatih-sahin-photo-487809243-34275218 (1).jpg';
import rubberPlantImg from '../assets/images/pexels-isha-paliwal-659092521-32368802.jpg';
import lavenderImg from '../assets/images/pexels-josh-a-d-4850116-28954309.jpg';
import rosemaryImg from '../assets/images/pexels-kimymoto-36176311.jpg';
import mintImg from '../assets/images/pexels-kpaukshtite-2317921.jpg';
import lemonBalmImg from '../assets/images/pexels-ladyhelga-26083404.jpg';
import thymeImg from '../assets/images/pexels-marcelo-joaquim-3414006-5241818.jpg';
import jasmineImg from '../assets/images/pexels-marek-piwnicki-3907296-6989484.jpg';
import zzPlantImg from '../assets/images/pexels-nietjuhart-7682361.jpg';
import pothosImg from '../assets/images/pexels-nietjuhart-17131051.jpg';
import castIronImg from '../assets/images/pexels-pakkontrack-4350843.jpg';
import englishIvyImg from '../assets/images/pexels-reojuve-32240563.jpg';
import chineseEvergreenImg from '../assets/images/pexels-tanhatamannasyed-34742489.jpg';
import philodendronImg from '../assets/images/pexels-thecactusena-20375354.jpg';

function ProductList({ activeCategory }) {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const categories = [
        {
            category: "Air Purifying",
            plants: [
                { name: "Snake Plant", cost: 15, image: snakePlantImg },
                { name: "Spider Plant", cost: 12, image: spiderPlantImg },
                { name: "Peace Lily", cost: 18, image: peaceLilyImg },
                { name: "Aloe Vera", cost: 10, image: aloeVeraImg },
                { name: "Boston Fern", cost: 20, image: bostonFernImg },
                { name: "Rubber Plant", cost: 22, image: rubberPlantImg }
            ]
        },
        {
            category: "Aromatic",
            plants: [
                { name: "Lavender", cost: 15, image: lavenderImg },
                { name: "Rosemary", cost: 12, image: rosemaryImg },
                { name: "Mint", cost: 10, image: mintImg },
                { name: "Lemon Balm", cost: 14, image: lemonBalmImg },
                { name: "Thyme", cost: 10, image: thymeImg },
                { name: "Jasmine", cost: 18, image: jasmineImg }
            ]
        },
        {
            category: "Low Light",
            plants: [
                { name: "ZZ Plant", cost: 25, image: zzPlantImg },
                { name: "Pothos", cost: 12, image: pothosImg },
                { name: "Cast Iron Plant", cost: 30, image: castIronImg },
                { name: "English Ivy", cost: 15, image: englishIvyImg },
                { name: "Chinese Evergreen", cost: 20, image: chineseEvergreenImg },
                { name: "Philodendron", cost: 18, image: philodendronImg }
            ]
        }
    ];

    const filteredCategories = activeCategory === "All" 
        ? categories 
        : categories.filter(cat => cat.category === activeCategory);

    return (
        <div className="product-list-container">
                <div className="product-grid">
                    {filteredCategories.map((cat, i) => (
                        <div key={i} className="category-section">
                            <h2 className="category-title">{cat.category}</h2>
                            <div className="plants-list">
                                {cat.plants.map((plant, j) => (
                                    <div className="plant-card" key={j}>
                                        <img src={plant.image} alt={plant.name} />
                                        <h3>{plant.name}</h3>
                                        <p className="price">${plant.cost}</p>
                                        <div className="plant-button-container">
                                            <button 
                                                className="add-to-cart-btn"
                                                disabled={cart.some(item => item.name === plant.name)}
                                                onClick={() => dispatch(addItem(plant))}>
                                                {cart.some(item => item.name === plant.name) ? "Added" : "Add to Cart"}
                                            </button>
                                            {cart.some(item => item.name === plant.name) && (
                                                <button 
                                                    className="remove-x-btn"
                                                    title="Remove from cart"
                                                    onClick={() => dispatch(removeItem(plant.name))}>
                                                    ✖
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
        </div>
    );
}

export default ProductList;