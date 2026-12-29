# Атрибуты предметов

Добавление к предметам атрибутов из майнкрафта и модификаций

## Обзор

### Расположение скрипта

В этом файле добавляются все атрибуты для предметов.  
[Атрибуты предметов](/docs/ru/developer/kubejs/export.md#атрибуты-предметов)

```
kubejs/
├── startup_scripts/
│   ├── alaya/
│   │   ├── items.attributes.js
```

---

### Пример Добавления Атрибута

В этом примере мы увеличили максимальную ману на 20 единиц из мода IronsSpells.

```
attributeAdd(e, ns.mc('diamond_sword'), 'irons_spellbooks:max_mana', 'a29efda9-b51e-4fac-92a1-7eeadaf9fe26', OPERATIONS.ADDITION, 'MY_LEGENDARY_ADDON', 20)
```

#### Поля:

* `ns.mc('diamond_sword')` - предмет на который будет добавляться атрибут
* `'irons_spellbooks:max_mana'` - предмет на который будет добавляться изменение
* `'a29efda9-b51e-4fac-92a1-7eeadaf9fe26'` - уникальный UUID, для каждого нового атрибута нужен уникальный UUID. Сгенерировать его можно [тут](https://www.uuidtools.com/minecraft)
* `OPERATIONS.ADDITION` - действие атрибута. В данном случае добавление. Остальные действия можно найти в скрипте
* `'MY_LEGENDARY_ADDON'` - уникальное имя атрибута
* `20` - значение для атрибута

---

### Пример Удаления Атрибута

```
attributeRemove(e, ns.mc('diamond_sword'), 'irons_spellbooks:max_mana', 'a29efda9-b51e-4fac-92a1-7eeadaf9fe26')
```

#### Поля:

* `ns.mc('diamond_sword')` - предмет на который будет добавляться атрибут
* `'irons_spellbooks:max_mana'` - предмет на который будет добавляться изменение
* `'a29efda9-b51e-4fac-92a1-7eeadaf9fe26'` - существующий UUID примененный к предмету

---

### Пример Получение Атрибута предмета

Дебаг всех атрибутов предмета в консоль.

```
debugAttributes(e, ns.mc('diamond_sword'))
```

#### Поля:

* `ns.mc('diamond_sword')` - предмет на который применится дебаг

