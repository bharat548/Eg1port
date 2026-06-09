import React from 'react';

const ParfaitCard = ({ name, price, description, recipeTypes, onSelect, image }) => {
  return (
    <article className="parfait-card" role="gridcell">
      <img className="parfait-image" src={image} alt={name} />
      <div className="parfait-card-content">
        <h2>{name}</h2>
        <p className="price">{price}</p>
        <p>{description}</p>
        <div className="recipe-selector">
          <label htmlFor={`select-${name.replace(/\s+/g, '-').toLowerCase()}`}>
            Choose a recipe
          </label>
          <select
            id={`select-${name.replace(/\s+/g, '-').toLowerCase()}`}
            onChange={(event) => onSelect(event.target.value)}
          >
            <option value="">Select...</option>
            {recipeTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>
    </article>
  );
};

export default ParfaitCard;
