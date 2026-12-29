// priority: 100
'use strict';

ForgeEvents.onEvent('net.minecraftforge.event.ItemAttributeModifierEvent', e => {
	registerAttributesItems(e);
});

StartupEvents.registry('item', (/** @param {Registry.Item} e */ e) => {
	registerCreateItems(e);
});

StartupEvents.registry('fluid', (/** @param {Registry.Fluid} e */ e) => {
	registerCreateFluids(e);
});

WorldgenEvents.remove(
	/** @param {Internal.RemoveWorldgenEventJS} e */(e) => {
		registerAasRemoveWorldgen(e);
	}
);

//Platform.mods.aas_core.name = "Alaya Genesis";
Platform.mods.kubejs.name = 'Alaya Genesis';
