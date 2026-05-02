const recipes = [
    {
        title: 'Spaghetti Bolognese',
        ingredients: 'spaghetti, minced meat, tomato sauce, onion, garlic',
        instructions: 'Boil spaghetti, Brown minced meat, Add sauce, Mix together'
    },
    {
        title: 'Chicken Curry',
        ingredients: 'chicken, curry powder, coconut milk, onion, garlic',
        instructions: 'Brown chicken, Add onion and garlic, Stir in curry powder, Add coconut milk, Simmer'
    }
];

let editingIndex = -1;

const form = document.getElementById('add-recipe-form');
const recipeList = document.getElementById('recipes');
const addButton = document.getElementById('submitbtn');

form.addEventListener('submit', event =>{
    event.preventDefault();

    const title = document.getElementById('title').value;
    const ingredients = document.getElementById('ingredients').value;
    const instructions = document.getElementById('instructions').value;

    if (!title || !ingredients || !instructions) {
        alert('Please fill in all input fields.');
        form.reset();
        return;
    }
        if (editingIndex === -1) {
        addRecipe(title, ingredients, instructions);
    } else {
        updateRecipe(editingIndex, title, ingredients, instructions);
        editingIndex = -1;
        addButton.textContent = 'Add Recipe';
    }

    form.reset();
    displayRecipes();
});


function addRecipe(title, ingredients, instructions){
    
    if (title && ingredients && instructions) {
     const recipe = { title, ingredients, instructions };   
        recipes.push(recipe);
    }
    else {
        alert('Please fill in all input fields.');
    }
};


function updateRecipe(index, title, ingredients, instructions) {
    recipes[index] = { title, ingredients, instructions };
};


function displayRecipes() {
  const recipeList = document.getElementById('recipes');
  recipeList.innerHTML = ''; 

  recipes.forEach((recipe, index) => {
    const recipeCard = document.createElement('div');
    recipeCard.classList.add('recipe-card');

    let ingredientsList = '';
        const ingredients = recipe.ingredients.split(',');
        ingredients.forEach(ingredient => {
            ingredientsList += `<li>${ingredient.trim()}</li>`;
        });

        let instructionsList = '';
        const instructions = recipe.instructions.split(',');
        instructions.forEach(instruction => {
            instructionsList += `<li>${instruction.trim()}</li>`;
        });

    recipeCard.innerHTML = `
      <h3 class="recipe-title">${recipe.title}</h3>
    
       <div class="recipe-section">
                <h4>Ingredients:</h4>
                <ul class="ingredients-list">
                    ${ingredientsList}
                </ul>
            </div>

        <div class="recipe-section">
                <h4>Instructions:</h4>
                <ol class="instructions-list">
                    ${instructionsList}
                </ol>
            </div>
            
        <div class="recipe-actions">
                <button class="btn btn-edit" onclick="editRecipe(${index})">Edit</button>
                <button class="btn btn-delete" onclick="deleteRecipe(${index})">Delete</button>
            </div>   
    `;

    recipeList.appendChild(recipeCard);
  });
};


function editRecipe(index) {
  const recipe = recipes[index];
  
  document.getElementById('title').value = recipe.title;
  document.getElementById('ingredients').value = recipe.ingredients;
  document.getElementById('instructions').value = recipe.instructions;

  addButton.textContent = 'Save Recipe';

  editingIndex = index;
};

function deleteRecipe(index) {
    if (confirm('Are you sure you want to delete this recipe?')) {
        recipes.splice(index, 1);
        displayRecipes();
        form.reset();
    }
};

displayRecipes(); // Call the function to display the recipes on page load

