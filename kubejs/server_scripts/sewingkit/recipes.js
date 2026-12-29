// priority: 0
// requires:sewingkit
'use strict';

function registerSewingKitRecipes(e) {
	let ns = global.Namespace;

	const remove_recipes = [
		ns.sew('bone_sewing_needle')
	];

	remove_recipes.forEach((recipe) => {
		e.remove({output: recipe});
	});

	e.shaped(ns.sew('bone_sewing_needle', 1), [
		'AB ',
		'   ',
		'   '
	], {
		A: ns.farm('flint_knife'),
		B: '#forge:bones'
	})
	.damageIngredient(ns.farm('flint_knife'), 1) // Указываем предмет и количество урона
	.keepIngredient(ns.farm('flint_knife'));       // Оставляем предмет в сетке крафта
}
