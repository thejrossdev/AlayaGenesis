// priority: 0
// requires: create
'use strict';

let AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier');
let UUID = Java.loadClass('java.util.UUID');
let BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');

let Debug = global.Debug;
let ns = global.Namespace;
let OPERATIONS = {
	ADDITION: AttributeModifier.Operation.ADDITION,  // example: +5 (простое сложение|simple addition)
	MULTIPLY_BASE: AttributeModifier.Operation.MULTIPLY_BASE, //example: ×1.05 (умножение базы|multiply by base)
	MULTIPLY_TOTAL: AttributeModifier.Operation.MULTIPLY_TOTAL  //example: ×1.05 (умножение итога|multiply by total)
}

function debugAttributes(e, item) {
	const itemStack = e.getItemStack();
	if (itemStack.getId() !== item) return;

	let modifiers = e.getModifiers();
	let registries = BuiltInRegistries.ATTRIBUTE;

	console.log(`═══════════════════════════════════════`);
	console.log(`🔍 Attributes: ${item}`);
	console.log(`📦 Item: ${itemStack.getDisplayName().getString()}`);
	console.log(`📍 Slot: ${e.getSlotType()}`);
	console.log(`───────────────────────────────────────`);

	if (modifiers.isEmpty()) {
		console.log('⚠️ Attributes not found');
		console.log('═══════════════════════════════════════');
		return;
	}

	let count = 0;
	for (let entry of modifiers.entries()) {
		let attrKey = entry.getKey();
		let mod = entry.getValue();

		let attrName = registries.getKey(attrKey).toString();
		let op = mod.getOperation();
		let opName = op === AttributeModifier.Operation.ADDITION ? '+' :
			op === AttributeModifier.Operation.MULTIPLY_BASE ? '× (base)' : '× (total)';

		console.log(`📌 ${attrName}:`);
		console.log(`UUID: ${mod.getId()}`);
		console.log(`Value: ${opName}${mod.getAmount()}`);
		console.log(`Operation: ${op}`);
		console.log(` `);

		count++;
	}

	console.log(`📊 Total modifiers: ${count}`);
	console.log('═══════════════════════════════════════');
}

function attributeAdd(e, item, attribute, attributeUUID, operation, attributeModifierName, attributeValue) {
	const itemStack = e.getItemStack();

	if (itemStack.getId() === item) {
		e.addModifier(attribute, new AttributeModifier(UUID.fromString(attributeUUID), attributeModifierName, attributeValue, operation));
	}
}

function attributeRemove(e, item, attribute, attributeUUID) {
	const itemStack = e.getItemStack();

	if (itemStack.getId() === item) {
		let registries = BuiltInRegistries.ATTRIBUTE;

		let targetAttribute = null;
		for (let attributeRegistry of registries) {
			let fullName = registries.getKey(attributeRegistry).toString();

			if (fullName === attribute) {
				targetAttribute = attributeRegistry;
				break;
			}
		}

		if (targetAttribute !== null) {
			let modifiers = e.getModifiers();
			let targetUUID = UUID.fromString(attributeUUID);
			let modifierToRemove = modifiers.get(targetAttribute)?.find(mod =>
				mod.getId().equals(targetUUID)
			);

			if (modifierToRemove) {
				e.removeModifier(targetAttribute, modifierToRemove);
				return true;
			}
		}
	}
}

/*
* Добавить атрибут к предмету.
* Искать атрибуты тут:
* Linux: <modpack folder>/local/kubejs/export/registries/attribute.json
* Windows: <export folder>/kubejs/export/registries/attribute.json
 */
function registerAttributesItems(e) {
	// Examples. UUID для нового всегда должен быть уникален. Можно сделать тут: https://www.uuidtools.com/minecraft
	//attributeAdd(e, ns.mc('diamond_sword'), 'irons_spellbooks:max_mana', 'a29efda9-b51e-4fac-92a1-7eeadaf9fe26', OPERATIONS.ADDITION, 'MY_LEGENDARY_ADDON', 20)

	attributeAdd(e, ns.icf('copper_sword'), 'minecraft:generic.attack_damage', '0ccd9533-baa6-46c9-b3a7-6ec9f3142069', OPERATIONS.ADDITION, '+1dmg', 1)

	//attributeRemove(e, ns.mc('diamond_sword'), 'irons_spellbooks:max_mana', 'a29efda9-b51e-4fac-92a1-7eeadaf9fe26')

	// Дебаг атрибутов. Отображается в консоли
	//debugAttributes(e, ns.tt('voidstrike_reaper'))

}
