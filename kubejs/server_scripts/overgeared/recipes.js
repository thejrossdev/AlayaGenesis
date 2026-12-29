// priority: 0
// requires:overgeared
"use strict";

function registerOvergearedRecipes(e) {
	let ns = global.Namespace;

	e.shaped(ns.geare("knappable_rock", 4), ["A  ", "   ", "   "], {
		A: ns.mc("cobblestone"),
	});
}
