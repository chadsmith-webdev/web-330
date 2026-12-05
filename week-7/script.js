'use strict';
/*
Author: Chad Smith
Date:  2026-12-05
File: script.js
*/

'use strict';

const chefs = [
  { name: 'Chef A', specialty: 'Italian cuisine', location: 'New York' },
  { name: 'Chef B', specialty: 'French cuisine', location: 'Paris' },
  { name: 'Chef C', specialty: 'Japanese cuisine', location: 'Tokyo' },
];

// Shared variable to store the currently retrieved chef
let currentChef = null;

function retrieveChef(index, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(chefs[index]), delay);
  });
}

// Update the DOM using the shared variable
function updateChef(elementId) {
  const el = document.getElementById(elementId);

  el.innerHTML = `<h2>${currentChef.name}</h2>
                  <p>Specialty: ${currentChef.specialty}</p>
                  <p>Location: ${currentChef.location}</p>`;
}

// Retrieve and display chef information using async/await
async function displayChefs() {
  const delays = [600, 900, 1200];

  for (let index = 0; index < chefs.length; index++) {
    try {
      currentChef = await retrieveChef(index, delays[index]);
      updateChef(`chef${index + 1}`);
    } catch (error) {
      console.error(`Error retrieving chef ${index + 1}:`, error);
    }
  }
}

displayChefs();
