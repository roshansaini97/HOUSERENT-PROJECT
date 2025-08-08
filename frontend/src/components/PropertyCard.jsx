// PropertyCard.jsx
import React from 'react';

const PropertyCard = ({ property }) => {
  return (
    <div>
      <img src={property.image} alt={property.title} />
      <h2>{property.title}</h2>
      <p>{property.description}</p>
      <p>₹{property.price}</p>
      <p>{property.location}</p>
    </div>
  );
};

export default PropertyCard;
