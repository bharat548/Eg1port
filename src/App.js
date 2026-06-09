import React, { useState, useEffect } from 'react';
import './App.css';
import ParfaitCard from './components/ParfaitCard';
import ImageGallery from './components/ImageGallery';

function App() {
  const [selectedParfait, setSelectedParfait] = useState(null);
  const [images, setImages] = useState([]);
  
  // Map recipe types to local images for Original Gut Health Parfait
  const recipeImageMap = {
    'Basic': '/image1.png',
    'Advanced': '/image2.png',
    'Custom': '/image3.png'
  };

  // Map recipe types to descriptions for Original Gut Health Parfait
  const recipeDescriptionMap = {
    'Basic': 'Simple and effective. Yogurt base with fermented grains and fresh berries for daily gut wellness.',
    'Advanced': 'Enhanced formula. Includes probiotics, prebiotic fiber, and antioxidant-rich berries for optimal digestive health.',
    'Custom': 'Build your own. Mix and match ingredients to create your perfect gut health parfait.'
  };
  
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/photos?_limit=3')
      .then(response => response.json())
      .then(data => setImages(data))
      .catch(error => console.error('Error fetching images:', error));
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>OgiEats</h1>
        <p>Science-Backed Nutrient-Rich Parfaits</p>
      </header>

      <main className="app-main">
        <div className="parfait-grid" role="grid">
          <ParfaitCard 
            name="Original Gut Health Parfait"
            price="$4.99"
            description="Daily gut support with fermented grains and berries"
            recipeTypes={['Basic', 'Advanced', 'Custom']}
            onSelect={(type) => {
              setSelectedParfait({ name: 'Original', selectedType: type });
              console.log('Selected Original Recipe:', type);
            }}
            image={images[0]?.url || 'https://via.placeholder.com/300x200'}
          />

          <ParfaitCard 
            name="High-Protein Athletic Recovery Parfait"
            price="$5.99"
            description="Post-workout recovery with protein-rich ingredients"
            recipeTypes={['Post-Workout', 'Muscle Gain', 'Endurance']}
            onSelect={(type) => {
              setSelectedParfait({ name: 'Athletic', selectedType: type });
              console.log('Selected Athletic Recipe:', type);
            }}
            image={images[1]?.url || 'https://via.placeholder.com/300x200'}
          />

          <ParfaitCard 
            name="Weight Management Parfait"
            price="$5.29"
            description="Balanced nutrition for weight management"
            recipeTypes={['Low Carb', 'Keto-Friendly', 'Balanced']}
            onSelect={(type) => {
              setSelectedParfait({ name: 'Weight Management', selectedType: type });
              console.log('Selected Weight Recipe:', type);
            }}
            image={images[2]?.url || 'https://via.placeholder.com/300x200'}
          />
        </div>

        {selectedParfait && (
          <section className="recipe-preview">
            <h2>{selectedParfait.name} Recipe Preview</h2>
            <p>You selected: {selectedParfait.selectedType} Recipe</p>
            {selectedParfait.name === 'Original' && recipeDescriptionMap[selectedParfait.selectedType] && (
              <p className="recipe-description">{recipeDescriptionMap[selectedParfait.selectedType]}</p>
            )}
            {selectedParfait.name === 'Original' && recipeImageMap[selectedParfait.selectedType] && (
              <div className="recipe-preview-image">
                <img 
                  src={recipeImageMap[selectedParfait.selectedType]} 
                  alt={`${selectedParfait.selectedType} Recipe`}
                  style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
                />
              </div>
            )}
            <ImageGallery />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
