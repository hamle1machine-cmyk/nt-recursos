document.addEventListener('DOMContentLoaded', function() {
const filterButtons = document.querySelectorAll('.category-btn');
const skillCards = document.querySelectorAll('.cajitaskill');
const skillsContainer = document.getElementById('skillsContainer');
if(!skillsContainer || skillsContainer.dataset.initialized)return;
skillsContainer.dataset.initialized='true';
const categoryData = {
'all': {title: 'Todas las Skills',
description: 'Lista completa de todas las habilidades disponibles.'
},'afinidades': {
title: 'Afinidades',
description: 'Manifestaciones ligadas a diferentes elementos o aspectos.'
},'medios': {
title: 'Medios',
description: 'Obtención o propulsión de poderes por medio de algo.'
},'metodos': {
title: 'Métodos',
description: 'Los recursos con las que se aplican las skills.'
},'sobrenaturales': {
title: 'Sobrenaturales',
description: 'Habilidades que van más allá del entendimiento humano.'
},'fisicos': {
title: 'Físicos',
description: 'Para quienes tengan aptitudes físicas sobresalientes.'
},'mentales': {
title: 'Mentales',
description: 'Incluyendo las capacidades psíquicas.'
}
};
function updateCategoryHeader(category) {
const titleElement = document.getElementById('overlayTitle');
const descElement = document.getElementById('categoryDescription');
const headerData = categoryData[category];
if (titleElement && headerData) {
titleElement.textContent = headerData.title;}
if (descElement && headerData) {
descElement.textContent = headerData.description;
}
}
filterButtons.forEach(button => {
button.addEventListener('click', function() {
filterButtons.forEach(btn => btn.classList.remove('active'));
this.classList.add('active');
const category = this.getAttribute('data-category');
filterSkills(category);
updateCategoryHeader(category);
});
});
updateCategoryHeader('all');
function filterSkills(category) {
skillCards.forEach(card => {
const cardCategory = card.getAttribute('data-category');
if (category === 'all' || cardCategory === category) {
        card.style.display = 'block';
        card.style.animation = 'ntSkillFade 0.5s ease-in';
} else {
        card.style.display = 'none';
}
});

}

});
