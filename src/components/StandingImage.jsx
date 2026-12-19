import React from 'react';
import image from '../assets/optimized/a12d69033bd0-1600.jpg';
import smallImage from '../assets/optimized/a12d69033bd0-800.jpg';
import '../App.css'

const ImageComponent = () => {
    return (
        <div className="standing-image">
            <img loading="lazy" decoding="async" fetchpriority="low" src={image} srcSet={`${smallImage} 800w, ${image} 1600w`} sizes="100vw" width="1920" height="1080" alt="Stenbeck poster with a man in a red tie standing in front of industrial tanks" />
        </div>
    );
};

export default ImageComponent;
