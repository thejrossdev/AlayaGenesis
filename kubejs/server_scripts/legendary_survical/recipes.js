// priority: 0
// requires: legendarysurvivaloverhaul
'use strict';

function registerLOHRecipes(e) {
	let ns = global.Namespace;

	const remove_recipes = [ns.loh('canteen')];

	remove_recipes.forEach((recipe) => {
		e.remove({output: recipe});
	});

	e.shaped(ns.loh('bandage', 1), [' BA', 'BAB', 'AB '], {
		A: ns.loh('plaster'),
		B: ns.mc('gold_nugget')
	});

	e.shaped(ns.loh('canteen', 1), [' B ', 'A A', 'AAA'], {
		A: ns.sew('leather_sheet'),
		B: ns.mc('copper_ingot')
	});
}
