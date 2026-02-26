/**
 * RecipeScaler - Main JavaScript
 * Recipe parsing, scaling, conversion, and storage
 */

// ==================== INGREDIENT DATABASE ====================
const ingredientDatabase = {
    // Dry goods (1 cup in grams)
    dry: {
        'flour': { cup: 120, name: 'All-Purpose Flour' },
        'all-purpose flour': { cup: 120, name: 'All-Purpose Flour' },
        'bread flour': { cup: 127, name: 'Bread Flour' },
        'cake flour': { cup: 114, name: 'Cake Flour' },
        'whole wheat flour': { cup: 120, name: 'Whole Wheat Flour' },
        'sugar': { cup: 200, name: 'Granulated Sugar' },
        'white sugar': { cup: 200, name: 'Granulated Sugar' },
        'granulated sugar': { cup: 200, name: 'Granulated Sugar' },
        'brown sugar': { cup: 220, name: 'Brown Sugar (packed)' },
        'powdered sugar': { cup: 125, name: 'Powdered Sugar' },
        'confectioners sugar': { cup: 125, name: 'Powdered Sugar' },
        'cocoa powder': { cup: 85, name: 'Cocoa Powder' },
        'oats': { cup: 90, name: 'Rolled Oats' },
        'rolled oats': { cup: 90, name: 'Rolled Oats' },
        'rice': { cup: 185, name: 'Rice (uncooked)' },
        'quinoa': { cup: 170, name: 'Quinoa (uncooked)' },
        'cornstarch': { cup: 120, name: 'Cornstarch' },
        'baking powder': { tsp: 4.8, name: 'Baking Powder' },
        'baking soda': { tsp: 4.6, name: 'Baking Soda' },
        'salt': { tsp: 6, name: 'Salt' },
        'yeast': { tsp: 3, name: 'Active Dry Yeast' }
    },
    // Liquids (1 cup in ml)
    liquid: {
        'water': { cup: 240, name: 'Water' },
        'milk': { cup: 240, name: 'Milk' },
        'oil': { cup: 240, name: 'Vegetable Oil' },
        'vegetable oil': { cup: 240, name: 'Vegetable Oil' },
        'olive oil': { cup: 216, name: 'Olive Oil' },
        'honey': { cup: 340, name: 'Honey' },
        'maple syrup': { cup: 320, name: 'Maple Syrup' },
        'corn syrup': { cup: 328, name: 'Corn Syrup' },
        'molasses': { cup: 328, name: 'Molasses' },
        'cream': { cup: 240, name: 'Heavy Cream' },
        'heavy cream': { cup: 240, name: 'Heavy Cream' },
        'buttermilk': { cup: 240, name: 'Buttermilk' },
        'coconut milk': { cup: 240, name: 'Coconut Milk' },
        'broth': { cup: 240, name: 'Broth/Stock' },
        'stock': { cup: 240, name: 'Broth/Stock' },
        'wine': { cup: 240, name: 'Wine' },
        'vinegar': { cup: 240, name: 'Vinegar' },
        'lemon juice': { cup: 244, name: 'Lemon Juice' },
        'lime juice': { cup: 244, name: 'Lime Juice' }
    },
    // Dairy (1 cup in grams unless noted)
    dairy: {
        'butter': { cup: 227, tbsp: 14.2, name: 'Butter' },
        'margarine': { cup: 230, name: 'Margarine' },
        'cream cheese': { cup: 227, name: 'Cream Cheese' },
        'sour cream': { cup: 240, name: 'Sour Cream' },
        'yogurt': { cup: 245, name: 'Yogurt' },
        'greek yogurt': { cup: 285, name: 'Greek Yogurt' },
        'ricotta': { cup: 248, name: 'Ricotta Cheese' },
        'cottage cheese': { cup: 226, name: 'Cottage Cheese' },
        'parmesan': { cup: 100, name: 'Parmesan (grated)' },
        'cheddar': { cup: 113, name: 'Cheddar (shredded)' },
        'mozzarella': { cup: 112, name: 'Mozzarella (shredded)' }
    },
    // Produce (common conversions)
    produce: {
        'onion': { each: 150, name: 'Onion (medium)' },
        'garlic': { clove: 5, name: 'Garlic Clove' },
        'carrot': { each: 60, name: 'Carrot (medium)' },
        'potato': { each: 170, name: 'Potato (medium)' },
        'tomato': { each: 150, name: 'Tomato (medium)' },
        'lemon': { each: 58, name: 'Lemon' },
        'lime': { each: 44, name: 'Lime' },
        'apple': { each: 180, name: 'Apple (medium)' },
        'banana': { each: 118, name: 'Banana (medium)' },
        'egg': { each: 50, name: 'Large Egg' },
        'eggs': { each: 50, name: 'Large Eggs' },
        'avocado': { each: 150, name: 'Avocado' }
    }
};

// Reference table data
const referenceData = {
    dry: [
        { ingredient: 'All-Purpose Flour', cup: '120g', tbsp: '8g', tsp: '2.6g' },
        { ingredient: 'Granulated Sugar', cup: '200g', tbsp: '12.5g', tsp: '4g' },
        { ingredient: 'Brown Sugar (packed)', cup: '220g', tbsp: '14g', tsp: '4.5g' },
        { ingredient: 'Powdered Sugar', cup: '125g', tbsp: '8g', tsp: '2.5g' },
        { ingredient: 'Cocoa Powder', cup: '85g', tbsp: '5g', tsp: '1.7g' },
        { ingredient: 'Rolled Oats', cup: '90g', tbsp: '6g', tsp: '2g' },
        { ingredient: 'Baking Powder', cup: '192g', tbsp: '12g', tsp: '4.8g' },
        { ingredient: 'Salt', cup: '288g', tbsp: '18g', tsp: '6g' }
    ],
    liquid: [
        { ingredient: 'Water', cup: '240ml', tbsp: '15ml', tsp: '5ml' },
        { ingredient: 'Milk', cup: '240ml', tbsp: '15ml', tsp: '5ml' },
        { ingredient: 'Heavy Cream', cup: '240ml', tbsp: '15ml', tsp: '5ml' },
        { ingredient: 'Honey', cup: '340g', tbsp: '21g', tsp: '7g' },
        { ingredient: 'Maple Syrup', cup: '320g', tbsp: '20g', tsp: '6.7g' },
        { ingredient: 'Olive Oil', cup: '216g', tbsp: '13.5g', tsp: '4.5g' },
        { ingredient: 'Vegetable Oil', cup: '220g', tbsp: '14g', tsp: '4.5g' }
    ],
    dairy: [
        { ingredient: 'Butter', cup: '227g', tbsp: '14g', tsp: '4.7g' },
        { ingredient: 'Cream Cheese', cup: '227g', tbsp: '14g', tsp: '4.7g' },
        { ingredient: 'Sour Cream', cup: '240g', tbsp: '15g', tsp: '5g' },
        { ingredient: 'Yogurt', cup: '245g', tbsp: '15g', tsp: '5g' },
        { ingredient: 'Greek Yogurt', cup: '285g', tbsp: '18g', tsp: '6g' },
        { ingredient: 'Cheddar (shredded)', cup: '113g', tbsp: '7g', tsp: '2.3g' },
        { ingredient: 'Parmesan (grated)', cup: '100g', tbsp: '6g', tsp: '2g' }
    ],
    produce: [
        { ingredient: 'Large Egg', cup: '-', tbsp: '-', tsp: '-' },
        { ingredient: 'Onion (medium)', cup: '150g diced', tbsp: '-', tsp: '-' },
        { ingredient: 'Carrot (medium)', cup: '60g', tbsp: '-', tsp: '-' },
        { ingredient: 'Potato (medium)', cup: '170g', tbsp: '-', tsp: '-' },
        { ingredient: 'Tomato (medium)', cup: '150g', tbsp: '-', tsp: '-' },
        { ingredient: 'Banana (medium)', cup: '118g mashed', tbsp: '-', tsp: '-' },
        { ingredient: 'Apple (medium)', cup: '180g diced', tbsp: '-', tsp: '-' }
    ]
};

// ==================== STATE ====================
let currentRecipe = {
    original: '',
    parsed: [],
    scale: 1,
    originalServings: 4,
    targetServings: 4,
    unitConversion: 'none',
    tempConversion: 'none'
};

let savedRecipes = JSON.parse(localStorage.getItem('savedRecipes') || '[]');

// ==================== DOM ELEMENTS ====================
const elements = {
    recipeInput: document.getElementById('recipeInput'),
    parseBtn: document.getElementById('parseBtn'),
    clearBtn: document.getElementById('clearBtn'),
    scalingSection: document.getElementById('scalingSection'),
    resultsSection: document.getElementById('resultsSection'),
    recipeOutput: document.getElementById('recipeOutput'),
    scaleInfo: document.getElementById('scaleInfo'),
    savedList: document.getElementById('savedList'),
    saveBtn: document.getElementById('saveBtn'),
    copyBtn: document.getElementById('copyBtn'),
    saveModal: document.getElementById('saveModal'),
    recipeName: document.getElementById('recipeName'),
    confirmSave: document.getElementById('confirmSave'),
    cancelSave: document.getElementById('cancelSave'),
    customScale: document.getElementById('customScale'),
    originalServings: document.getElementById('originalServings'),
    targetServings: document.getElementById('targetServings'),
    referenceContent: document.getElementById('referenceContent')
};

// ==================== RECIPE PARSING ====================
const fractionMap = {
    '½': 0.5, '1/2': 0.5,
    '⅓': 0.333, '1/3': 0.333,
    '⅔': 0.667, '2/3': 0.667,
    '¼': 0.25, '1/4': 0.25,
    '¾': 0.75, '3/4': 0.75,
    '⅕': 0.2, '1/5': 0.2,
    '⅖': 0.4, '2/5': 0.4,
    '⅗': 0.6, '3/5': 0.6,
    '⅘': 0.8, '4/5': 0.8,
    '⅙': 0.167, '1/6': 0.167,
    '⅚': 0.833, '5/6': 0.833,
    '⅛': 0.125, '1/8': 0.125,
    '⅜': 0.375, '3/8': 0.375,
    '⅝': 0.625, '5/8': 0.625,
    '⅞': 0.875, '7/8': 0.875
};

const units = ['cup', 'cups', 'tbsp', 'tablespoon', 'tablespoons', 'tsp', 'teaspoon', 'teaspoons', 
               'oz', 'ounce', 'ounces', 'lb', 'lbs', 'pound', 'pounds', 'g', 'gram', 'grams', 
               'kg', 'kilogram', 'kilograms', 'ml', 'milliliter', 'milliliters', 'l', 'liter', 
               'liters', 'pint', 'pints', 'quart', 'quarts', 'gallon', 'gallons', 'clove', 'cloves',
               'stick', 'sticks', 'pinch', 'pinches', 'dash', 'dashes', 'piece', 'pieces', 
               'slice', 'slices', 'can', 'cans', 'package', 'pkg', 'bunch', 'bunches'];

function parseRecipe(text) {
    const lines = text.split('\n').filter(line => line.trim());
    const parsed = [];
    
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        
        // Try to parse as ingredient
        const ingredient = parseIngredientLine(trimmed);
        parsed.push(ingredient);
    }
    
    return parsed;
}

function parseIngredientLine(line) {
    // Match patterns like "2 cups flour", "1/2 tsp salt", "3 eggs", etc.
    const quantityPattern = '([\\d\\s./½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]+)?';
    const unitPattern = '(' + units.join('|') + ')?';
    const rangePattern = '(?:\\s*[-to]+\\s*' + quantityPattern + ')?';
    
    const regex = new RegExp(`^${quantityPattern}${rangePattern}\\s*${unitPattern}\\s*(.+)$`, 'i');
    const match = line.match(regex);
    
    if (match) {
        let quantity = parseQuantity(match[1]);
        const unit = (match[3] || '').toLowerCase();
        const ingredient = match[4].trim();
        
        // Check for range (e.g., "2-3 cups" or "1 to 2 cups")
        if (match[2]) {
            const rangeEnd = parseQuantity(match[2].replace(/[-to]+/i, '').trim());
            if (rangeEnd) {
                quantity = (quantity + rangeEnd) / 2; // Use average for scaling
            }
        }
        
        return {
            type: 'ingredient',
            original: line,
            quantity: quantity || 1,
            unit: unit,
            ingredient: ingredient,
            isTemperature: false
        };
    }
    
    // Check for temperature patterns
    const tempMatch = line.match(/(\d+)\s*°?\s*(F|C|fahrenheit|celsius)/i);
    if (tempMatch) {
        return {
            type: 'temperature',
            original: line,
            value: parseFloat(tempMatch[1]),
            unit: tempMatch[2].toLowerCase().startsWith('f') ? 'F' : 'C',
            isTemperature: true
        };
    }
    
    // Regular text (instruction or note)
    return {
        type: 'text',
        original: line,
        content: line
    };
}

function parseQuantity(qty) {
    if (!qty) return null;
    
    qty = qty.trim();
    
    // Check for unicode fractions
    for (const [fraction, value] of Object.entries(fractionMap)) {
        if (qty === fraction) return value;
        if (qty.includes(fraction)) {
            const whole = qty.replace(fraction, '').trim();
            return (parseFloat(whole) || 0) + value;
        }
    }
    
    // Check for regular fractions like "1/2"
    const fractionMatch = qty.match(/(\d+)\s*\/\s*(\d+)/);
    if (fractionMatch) {
        const whole = qty.split(/\d+\s*\/\s*\d+/)[0].trim();
        return (parseFloat(whole) || 0) + (parseFloat(fractionMatch[1]) / parseFloat(fractionMatch[2]));
    }
    
    // Regular number
    const num = parseFloat(qty);
    return isNaN(num) ? null : num;
}

function formatQuantity(num) {
    if (num === null || num === undefined) return '';
    
    // Check for nice fractions
    const tolerance = 0.02;
    const fractions = [
        [0.125, '⅛'], [0.167, '⅙'], [0.2, '⅕'], [0.25, '¼'],
        [0.333, '⅓'], [0.375, '⅜'], [0.4, '⅖'], [0.5, '½'],
        [0.6, '⅗'], [0.625, '⅝'], [0.667, '⅔'], [0.75, '¾'],
        [0.8, '⅘'], [0.833, '⅚'], [0.875, '⅞']
    ];
    
    const whole = Math.floor(num);
    const decimal = num - whole;
    
    for (const [frac, symbol] of fractions) {
        if (Math.abs(decimal - frac) < tolerance) {
            return whole > 0 ? `${whole} ${symbol}` : symbol;
        }
    }
    
    // Return decimal with max 2 places
    return Number(num.toFixed(2)).toString();
}

// ==================== SCALING & CONVERSION ====================
function scaleRecipe() {
    const scale = currentRecipe.scale;
    const unitConv = currentRecipe.unitConversion;
    const tempConv = currentRecipe.tempConversion;
    
    const scaled = currentRecipe.parsed.map(item => {
        if (item.type === 'ingredient') {
            let newQty = item.quantity * scale;
            let newUnit = item.unit;
            
            // Unit conversion
            if (unitConv !== 'none' && item.unit) {
                const converted = convertUnit(newQty, item.unit, item.ingredient, unitConv);
                newQty = converted.quantity;
                newUnit = converted.unit;
            }
            
            return {
                ...item,
                scaledQuantity: newQty,
                scaledUnit: newUnit
            };
        } else if (item.type === 'temperature') {
            let newTemp = item.value;
            let newUnit = item.unit;
            
            if (tempConv === 'f-to-c' && item.unit === 'F') {
                newTemp = (item.value - 32) * 5 / 9;
                newUnit = 'C';
            } else if (tempConv === 'c-to-f' && item.unit === 'C') {
                newTemp = item.value * 9 / 5 + 32;
                newUnit = 'F';
            }
            
            return {
                ...item,
                scaledValue: Math.round(newTemp),
                scaledUnit: newUnit
            };
        }
        return item;
    });
    
    return scaled;
}

function convertUnit(quantity, unit, ingredient, target) {
    const allIngredients = { ...ingredientDatabase.dry, ...ingredientDatabase.liquid, ...ingredientDatabase.dairy };
    const ingKey = Object.keys(allIngredients).find(k => ingredient.toLowerCase().includes(k));
    const ingData = ingKey ? allIngredients[ingKey] : null;
    
    // Metric conversion
    if (target === 'metric') {
        if (['cup', 'cups'].includes(unit) && ingData) {
            if (ingData.cup) return { quantity: Math.round(quantity * ingData.cup), unit: 'g' };
        }
        if (['tbsp', 'tablespoon', 'tablespoons'].includes(unit) && ingData?.tbsp) {
            return { quantity: Math.round(quantity * ingData.tbsp), unit: 'g' };
        }
        if (['tsp', 'teaspoon', 'teaspoons'].includes(unit) && ingData?.tsp) {
            return { quantity: Math.round(quantity * ingData.tsp), unit: 'g' };
        }
        if (['oz', 'ounce', 'ounces'].includes(unit)) {
            return { quantity: Math.round(quantity * 28.35), unit: 'g' };
        }
        if (['lb', 'lbs', 'pound', 'pounds'].includes(unit)) {
            return { quantity: Math.round(quantity * 453.59), unit: 'g' };
        }
        if (['fl oz', 'fluid ounce'].includes(unit)) {
            return { quantity: Math.round(quantity * 29.57), unit: 'ml' };
        }
        if (['pint', 'pints'].includes(unit)) {
            return { quantity: Math.round(quantity * 473), unit: 'ml' };
        }
        if (['quart', 'quarts'].includes(unit)) {
            return { quantity: Math.round(quantity * 946), unit: 'ml' };
        }
        if (['gallon', 'gallons'].includes(unit)) {
            return { quantity: Math.round(quantity * 3785), unit: 'ml' };
        }
    }
    
    // Imperial conversion (simplified)
    if (target === 'imperial') {
        if (['g', 'gram', 'grams'].includes(unit)) {
            if (quantity >= 453) return { quantity: Math.round(quantity / 453.59 * 10) / 10, unit: 'lb' };
            return { quantity: Math.round(quantity / 28.35 * 10) / 10, unit: 'oz' };
        }
        if (['ml', 'milliliter', 'milliliters'].includes(unit)) {
            if (quantity >= 240) return { quantity: Math.round(quantity / 240 * 10) / 10, unit: 'cups' };
            return { quantity: Math.round(quantity / 15 * 10) / 10, unit: 'tbsp' };
        }
    }
    
    return { quantity, unit };
}

// ==================== RENDERING ====================
function renderRecipe() {
    const scaled = scaleRecipe();
    
    let html = '';
    for (const item of scaled) {
        if (item.type === 'ingredient') {
            const qty = formatQuantity(item.scaledQuantity);
            const unit = item.scaledUnit || '';
            const unitDisplay = unit ? `<span class="unit">${unit}</span>` : '';
            html += `<div class="ingredient-line">
                <span class="quantity">${qty}</span> ${unitDisplay} <span class="ingredient">${item.ingredient}</span>
            </div>`;
        } else if (item.type === 'temperature') {
            html += `<div class="ingredient-line">
                <span class="quantity">${item.scaledValue}°${item.scaledUnit}</span>
            </div>`;
        } else {
            html += `<div class="ingredient-line" style="font-style: italic; color: var(--text-medium);">${item.content}</div>`;
        }
    }
    
    elements.recipeOutput.innerHTML = html;
    
    // Update scale info
    const scaleText = currentRecipe.scale === Math.floor(currentRecipe.scale) ? 
        `${currentRecipe.scale}×` : `${currentRecipe.scale.toFixed(1)}×`;
    elements.scaleInfo.innerHTML = `
        <span class="scale-badge">${scaleText}</span>
        <span class="serving-info">${currentRecipe.targetServings} servings</span>
    `;
}

function renderReference(tab) {
    const data = referenceData[tab];
    if (!data) return;
    
    let html = '<table class="ref-table"><thead><tr><th>Ingredient</th><th>1 Cup</th><th>1 Tbsp</th><th>1 Tsp</th></tr></thead><tbody>';
    for (const row of data) {
        html += `<tr><td>${row.ingredient}</td><td>${row.cup}</td><td>${row.tbsp}</td><td>${row.tsp}</td></tr>`;
    }
    html += '</tbody></table>';
    
    elements.referenceContent.innerHTML = html;
}

function renderSavedRecipes() {
    if (savedRecipes.length === 0) {
        elements.savedList.innerHTML = '<p class="empty-state">No saved recipes yet. Scale and save your first recipe!</p>';
        return;
    }
    
    let html = '';
    for (let i = 0; i < savedRecipes.length; i++) {
        const recipe = savedRecipes[i];
        const date = new Date(recipe.savedAt).toLocaleDateString();
        html += `
            <div class="saved-recipe">
                <div class="saved-recipe-info">
                    <h4>${recipe.name}</h4>
                    <div class="saved-recipe-meta">Saved on ${date} • ${recipe.servings} servings</div>
                </div>
                <div class="saved-recipe-actions">
                    <button class="btn-secondary load-recipe" data-index="${i}">Load</button>
                    <button class="btn-secondary delete-recipe" data-index="${i}" style="color: var(--accent);">Delete</button>
                </div>
            </div>
        `;
    }
    
    elements.savedList.innerHTML = html;
    
    // Add event listeners
    document.querySelectorAll('.load-recipe').forEach(btn => {
        btn.addEventListener('click', (e) => loadRecipe(parseInt(e.target.dataset.index)));
    });
    document.querySelectorAll('.delete-recipe').forEach(btn => {
        btn.addEventListener('click', (e) => deleteRecipe(parseInt(e.target.dataset.index)));
    });
}

// ==================== ACTIONS ====================
function parseAndShow() {
    const text = elements.recipeInput.value.trim();
    if (!text) {
        showToast('Please enter a recipe first!');
        return;
    }
    
    currentRecipe.original = text;
    currentRecipe.parsed = parseRecipe(text);
    currentRecipe.scale = 1;
    
    elements.scalingSection.style.display = 'block';
    elements.resultsSection.style.display = 'block';
    
    // Reset controls
    document.querySelectorAll('.scale-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.scale-btn[data-scale="1"]').classList.add('active');
    elements.customScale.value = 1;
    elements.originalServings.value = 4;
    elements.targetServings.value = 4;
    
    renderRecipe();
    
    // Scroll to results
    elements.resultsSection.scrollIntoView({ behavior: 'smooth' });
}

function setScale(scale) {
    currentRecipe.scale = scale;
    elements.customScale.value = scale;
    
    // Update serving size based on scale
    const original = parseInt(elements.originalServings.value) || 4;
    elements.targetServings.value = Math.round(original * scale);
    currentRecipe.originalServings = original;
    currentRecipe.targetServings = Math.round(original * scale);
    
    renderRecipe();
}

function updateServingScale() {
    const original = parseInt(elements.originalServings.value) || 4;
    const target = parseInt(elements.targetServings.value) || 4;
    
    currentRecipe.originalServings = original;
    currentRecipe.targetServings = target;
    currentRecipe.scale = target / original;
    
    elements.customScale.value = Number(currentRecipe.scale.toFixed(2));
    
    // Update scale buttons
    document.querySelectorAll('.scale-btn').forEach(btn => {
        btn.classList.toggle('active', parseFloat(btn.dataset.scale) === currentRecipe.scale);
    });
    
    renderRecipe();
}

function saveRecipe() {
    const name = elements.recipeName.value.trim();
    if (!name) {
        showToast('Please enter a recipe name');
        return;
    }
    
    const recipe = {
        name,
        original: currentRecipe.original,
        parsed: currentRecipe.parsed,
        scale: currentRecipe.scale,
        servings: currentRecipe.targetServings,
        savedAt: new Date().toISOString()
    };
    
    savedRecipes.push(recipe);
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    
    elements.saveModal.style.display = 'none';
    elements.recipeName.value = '';
    renderSavedRecipes();
    showToast('Recipe saved!');
}

function loadRecipe(index) {
    const recipe = savedRecipes[index];
    if (!recipe) return;
    
    elements.recipeInput.value = recipe.original;
    currentRecipe = {
        original: recipe.original,
        parsed: recipe.parsed,
        scale: recipe.scale,
        originalServings: 4,
        targetServings: recipe.servings,
        unitConversion: 'none',
        tempConversion: 'none'
    };
    
    elements.scalingSection.style.display = 'block';
    elements.resultsSection.style.display = 'block';
    elements.originalServings.value = 4;
    elements.targetServings.value = recipe.servings;
    elements.customScale.value = recipe.scale;
    
    renderRecipe();
    showToast('Recipe loaded!');
}

function deleteRecipe(index) {
    savedRecipes.splice(index, 1);
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    renderSavedRecipes();
    showToast('Recipe deleted');
}

function copyToClipboard() {
    const text = elements.recipeOutput.innerText;
    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!');
    });
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', () => {
    // Parse button
    elements.parseBtn.addEventListener('click', parseAndShow);
    
    // Clear button
    elements.clearBtn.addEventListener('click', () => {
        elements.recipeInput.value = '';
        elements.scalingSection.style.display = 'none';
        elements.resultsSection.style.display = 'none';
    });
    
    // Scale buttons
    document.querySelectorAll('.scale-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.scale-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setScale(parseFloat(btn.dataset.scale));
        });
    });
    
    // Custom scale
    elements.customScale.addEventListener('input', () => {
        const scale = parseFloat(elements.customScale.value) || 1;
        setScale(scale);
    });
    
    // Serving size
    elements.originalServings.addEventListener('input', updateServingScale);
    elements.targetServings.addEventListener('input', updateServingScale);
    
    // Unit conversion
    document.querySelectorAll('.unit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.unit-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentRecipe.unitConversion = btn.dataset.conversion;
            renderRecipe();
        });
    });
    
    // Temperature conversion
    document.querySelectorAll('.temp-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.temp-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentRecipe.tempConversion = btn.dataset.temp;
            renderRecipe();
        });
    });
    
    // Copy button
    elements.copyBtn.addEventListener('click', copyToClipboard);
    
    // Save modal
    elements.saveBtn.addEventListener('click', () => {
        elements.saveModal.style.display = 'flex';
        elements.recipeName.focus();
    });
    
    elements.cancelSave.addEventListener('click', () => {
        elements.saveModal.style.display = 'none';
        elements.recipeName.value = '';
    });
    
    elements.confirmSave.addEventListener('click', saveRecipe);
    
    elements.recipeName.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveRecipe();
    });
    
    // Close modal on outside click
    elements.saveModal.addEventListener('click', (e) => {
        if (e.target === elements.saveModal) {
            elements.saveModal.style.display = 'none';
        }
    });
    
    // Reference tabs
    document.querySelectorAll('.ref-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.ref-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderReference(tab.dataset.tab);
        });
    });
    
    // Initial render
    renderReference('dry');
    renderSavedRecipes();
});
