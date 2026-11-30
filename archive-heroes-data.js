// Пул выбора DOTA IMBA и базовые параметры локальной сборки Dota 2.
window.IMBA_ARCHIVE_HEROES = {
  "heroes": [
    {
      "id": "abaddon", "name": "Abaddon", "attribute": "universal", "aliases": ["абаддон", "аббадон"],
      "stats": {"strength": 21, "agility": 22, "intellect": 19, "strengthGain": 2.6, "agilityGain": 1.5, "intellectGain": 2, "health": 200, "mana": 75, "armor": -1, "damageMin": 22, "damageMax": 32, "moveSpeed": 325, "attackRange": 150, "attackRate": 1.5},
      "level1": {"health": 620, "mana": 303, "armor": 2.67, "damageMin": 49.9, "damageMax": 59.9}
    },
    {
      "id": "alchemist", "name": "Alchemist", "attribute": "strength", "aliases": ["Razzil", "алкемист", "алхимик", "раззил темновар", "химик"],
      "stats": {"strength": 23, "agility": 19, "intellect": 25, "strengthGain": 2.7, "agilityGain": 1.5, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 0, "damageMin": 27, "damageMax": 33, "moveSpeed": 290, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 375, "armor": 3.17, "damageMin": 50, "damageMax": 56}
    },
    {
      "id": "ancient_apparition", "name": "Ancient Apparition", "attribute": "intellect", "aliases": ["Ancient", "Apparition", "aa", "эншент", "апаришн", "аппаришн", "аппарат", "аа", "калдр"],
      "stats": {"strength": 20, "agility": 20, "intellect": 23, "strengthGain": 1.9, "agilityGain": 2, "intellectGain": 3.1, "health": 200, "mana": 75, "armor": -1, "damageMin": 21, "damageMax": 31, "moveSpeed": 285, "attackRange": 675, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 351, "armor": 2.33, "damageMin": 44, "damageMax": 54}
    },
    {
      "id": "antimage", "name": "Anti-Mage", "attribute": "agility", "aliases": ["am", "wei", "ам", "антимаг", "вэй"],
      "stats": {"strength": 21, "agility": 25, "intellect": 12, "strengthGain": 1.6, "agilityGain": 2.8, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 2, "damageMin": 29, "damageMax": 33, "moveSpeed": 315, "attackRange": 150, "attackRate": 1.4},
      "level1": {"health": 620, "mana": 219, "armor": 6.17, "damageMin": 54, "damageMax": 58}
    },
    {
      "id": "axe", "name": "Axe", "attribute": "strength", "aliases": ["X", "акс", "топор", "могул-хан", "икс"],
      "stats": {"strength": 25, "agility": 18, "intellect": 18, "strengthGain": 2.7, "agilityGain": 1.5, "intellectGain": 1.6, "health": 200, "mana": 75, "armor": 0, "damageMin": 31, "damageMax": 35, "moveSpeed": 315, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 700, "mana": 291, "armor": 3.0, "damageMin": 56, "damageMax": 60}
    },
    {
      "id": "bane", "name": "Bane", "attribute": "universal", "aliases": ["бейн", "бэйн", "атропос"],
      "stats": {"strength": 23, "agility": 23, "intellect": 23, "strengthGain": 2.5, "agilityGain": 2.5, "intellectGain": 2.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 24, "damageMax": 30, "moveSpeed": 305, "attackRange": 425, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 351, "armor": 3.83, "damageMin": 55.05, "damageMax": 61.05}
    },
    {
      "id": "batrider", "name": "Batrider", "attribute": "universal", "aliases": ["br", "батрайдер", "бэтрайдер", "бэтик"],
      "stats": {"strength": 23, "agility": 13, "intellect": 23, "strengthGain": 2.9, "agilityGain": 2, "intellectGain": 3.2, "health": 200, "mana": 75, "armor": 1, "damageMin": 12, "damageMax": 16, "moveSpeed": 310, "attackRange": 400, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 351, "armor": 3.17, "damageMin": 38.55, "damageMax": 42.55}
    },
    {
      "id": "beastmaster", "name": "Beastmaster", "attribute": "universal", "aliases": ["bm", "бистмастер", "каррох"],
      "stats": {"strength": 24, "agility": 19, "intellect": 16, "strengthGain": 2.9, "agilityGain": 2.3, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": -1, "damageMin": 23, "damageMax": 27, "moveSpeed": 305, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 680, "mana": 267, "armor": 2.17, "damageMin": 49.55, "damageMax": 53.55}
    },
    {
      "id": "bloodseeker", "name": "Bloodseeker", "attribute": "agility", "aliases": ["bs", "бладсикер", "блудсикер", "бс", "стригвир"],
      "stats": {"strength": 24, "agility": 24, "intellect": 17, "strengthGain": 2.7, "agilityGain": 3.1, "intellectGain": 2, "health": 200, "mana": 75, "armor": 2, "damageMin": 35, "damageMax": 41, "moveSpeed": 290, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 680, "mana": 279, "armor": 6.0, "damageMin": 59, "damageMax": 65}
    },
    {
      "id": "bounty_hunter", "name": "Bounty Hunter", "attribute": "agility", "aliases": ["Bounty", "Hunter", "bh", "баунти хантер", "бх", "гондар"],
      "stats": {"strength": 19, "agility": 21, "intellect": 20, "strengthGain": 2.5, "agilityGain": 2.6, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": 5, "damageMin": 33, "damageMax": 41, "moveSpeed": 325, "attackRange": 150, "attackRate": 1.5},
      "level1": {"health": 580, "mana": 315, "armor": 8.5, "damageMin": 54, "damageMax": 62}
    },
    {
      "id": "brewmaster", "name": "Brewmaster", "attribute": "universal", "aliases": ["bm", "Mangix", "брюмастер", "пиво", "мангикс"],
      "stats": {"strength": 24, "agility": 19, "intellect": 17, "strengthGain": 3.2, "agilityGain": 2, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": 1, "damageMin": 26, "damageMax": 33, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 680, "mana": 279, "armor": 4.17, "damageMin": 53.0, "damageMax": 60.0}
    },
    {
      "id": "bristleback", "name": "Bristleback", "attribute": "strength", "aliases": ["Rigwarl", "bb", "Bristlebot", "бристлбэк", "брислбэк", "ёжик", "ежик", "ригварл", "бристлбот", "брислбот"],
      "stats": {"strength": 22, "agility": 17, "intellect": 15, "strengthGain": 2.8, "agilityGain": 1.8, "intellectGain": 2.8, "health": 200, "mana": 75, "armor": 1, "damageMin": 34, "damageMax": 40, "moveSpeed": 295, "attackRange": 150, "attackRate": 1.8},
      "level1": {"health": 640, "mana": 255, "armor": 3.83, "damageMin": 56, "damageMax": 62}
    },
    {
      "id": "centaur", "name": "Centaur Warrunner", "attribute": "strength", "aliases": ["Warrunner", "кентавр-вождь", "брэдводен"],
      "stats": {"strength": 28, "agility": 15, "intellect": 15, "strengthGain": 4.3, "agilityGain": 1, "intellectGain": 1.6, "health": 200, "mana": 75, "armor": -2, "damageMin": 34, "damageMax": 36, "moveSpeed": 295, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 760, "mana": 255, "armor": 0.5, "damageMin": 62, "damageMax": 64}
    },
    {
      "id": "chaos_knight", "name": "Chaos Knight", "attribute": "strength", "aliases": ["Chaos", "Knight", "ck", "хаос", "чаос", "кейос", "найт", "цк", "рыцарь хаоса"],
      "stats": {"strength": 24, "agility": 18, "intellect": 18, "strengthGain": 3.1, "agilityGain": 1.8, "intellectGain": 1.2, "health": 200, "mana": 75, "armor": 2, "damageMin": 37, "damageMax": 47, "moveSpeed": 325, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 680, "mana": 291, "armor": 5.0, "damageMin": 61, "damageMax": 71}
    },
    {
      "id": "clinkz", "name": "Clinkz", "attribute": "agility", "aliases": ["клинкз", "боник"],
      "stats": {"strength": 18, "agility": 25, "intellect": 21, "strengthGain": 2, "agilityGain": 2.7, "intellectGain": 2.2, "health": 200, "mana": 75, "armor": 0, "damageMin": 19, "damageMax": 25, "moveSpeed": 285, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 560, "mana": 327, "armor": 4.17, "damageMin": 44, "damageMax": 50}
    },
    {
      "id": "rattletrap", "name": "Clockwerk", "attribute": "strength", "aliases": ["cw", "клокверк", "болтозвяк"],
      "stats": {"strength": 26, "agility": 13, "intellect": 18, "strengthGain": 3.2, "agilityGain": 2.3, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 1, "damageMin": 24, "damageMax": 26, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 720, "mana": 291, "armor": 3.17, "damageMin": 50, "damageMax": 52}
    },
    {
      "id": "crystal_maiden", "name": "Crystal Maiden", "attribute": "intellect", "aliases": ["Crystal", "Maiden", "cm", "rylai", "wolf", "кристал", "мэйденка", "мейденка", "цмка", "рилай", "волчица"],
      "stats": {"strength": 17, "agility": 16, "intellect": 20, "strengthGain": 2.2, "agilityGain": 1.8, "intellectGain": 3.3, "health": 200, "mana": 75, "armor": 0, "damageMin": 28, "damageMax": 34, "moveSpeed": 280, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 540, "mana": 315, "armor": 2.67, "damageMin": 48, "damageMax": 54}
    },
    {
      "id": "dark_seer", "name": "Dark Seer", "attribute": "intellect", "aliases": ["Dark", "Seer", "ds", "Ishkafel", "дарк", "сир", "дс", "ишкафэль"],
      "stats": {"strength": 20, "agility": 19, "intellect": 23, "strengthGain": 2.6, "agilityGain": 1.5, "intellectGain": 2.7, "health": 200, "mana": 75, "armor": 2, "damageMin": 31, "damageMax": 37, "moveSpeed": 295, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 351, "armor": 5.17, "damageMin": 54, "damageMax": 60}
    },
    {
      "id": "dark_willow", "name": "Dark Willow", "attribute": "intellect", "aliases": ["Dark", "Willow", "dw", "Mireska", "дарк виллоу", "вилка", "миреска солнечная", "фея"],
      "stats": {"strength": 19, "agility": 18, "intellect": 22, "strengthGain": 2, "agilityGain": 1.6, "intellectGain": 3.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 27, "damageMax": 35, "moveSpeed": 290, "attackRange": 475, "attackRate": 1.5},
      "level1": {"health": 580, "mana": 339, "armor": 3.0, "damageMin": 49, "damageMax": 57}
    },
    {
      "id": "dawnbreaker", "name": "Dawnbreaker", "attribute": "strength", "aliases": ["Valora", "донбрейкер", "валора"],
      "stats": {"strength": 25, "agility": 14, "intellect": 20, "strengthGain": 3.4, "agilityGain": 1.7, "intellectGain": 2, "health": 200, "mana": 75, "armor": 2, "damageMin": 30, "damageMax": 34, "moveSpeed": 300, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 700, "mana": 315, "armor": 4.33, "damageMin": 55, "damageMax": 59}
    },
    {
      "id": "dazzle", "name": "Dazzle", "attribute": "universal", "aliases": ["даззл"],
      "stats": {"strength": 19, "agility": 20, "intellect": 23, "strengthGain": 2.3, "agilityGain": 1.7, "intellectGain": 3.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 19, "damageMax": 25, "moveSpeed": 305, "attackRange": 575, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 351, "armor": 3.33, "damageMin": 46.9, "damageMax": 52.9}
    },
    {
      "id": "death_prophet", "name": "Death Prophet", "attribute": "universal", "aliases": ["Death", "Prophet", "dp", "Krobelus", "дэс", "дэф", "профетка", "дп", "кроба", "кробелус"],
      "stats": {"strength": 21, "agility": 17, "intellect": 24, "strengthGain": 2.9, "agilityGain": 2.3, "intellectGain": 3, "health": 200, "mana": 75, "armor": 1, "damageMin": 18, "damageMax": 28, "moveSpeed": 295, "attackRange": 500, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 363, "armor": 3.83, "damageMin": 45.9, "damageMax": 55.9}
    },
    {
      "id": "disruptor", "name": "Disruptor", "attribute": "intellect", "aliases": ["дизраптор", "дисраптор"],
      "stats": {"strength": 21, "agility": 15, "intellect": 21, "strengthGain": 2.4, "agilityGain": 1.4, "intellectGain": 2.9, "health": 200, "mana": 75, "armor": 0, "damageMin": 26, "damageMax": 36, "moveSpeed": 300, "attackRange": 625, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 327, "armor": 2.5, "damageMin": 47, "damageMax": 57}
    },
    {
      "id": "doom_bringer", "name": "Doom", "attribute": "strength", "aliases": ["db", "дум", "люцифер"],
      "stats": {"strength": 24, "agility": 15, "intellect": 15, "strengthGain": 3.6, "agilityGain": 1.5, "intellectGain": 2.1, "health": 200, "mana": 75, "armor": 1, "damageMin": 32, "damageMax": 42, "moveSpeed": 290, "attackRange": 175, "attackRate": 1.9},
      "level1": {"health": 680, "mana": 255, "armor": 3.5, "damageMin": 56, "damageMax": 66}
    },
    {
      "id": "dragon_knight", "name": "Dragon Knight", "attribute": "strength", "aliases": ["Dragon", "Knight", "dk", "davion", "dragon's blood", "дрэгон", "драгон", "найт", "дк", "дэвион", "рыцарь", "дракон"],
      "stats": {"strength": 21, "agility": 14, "intellect": 18, "strengthGain": 3.2, "agilityGain": 2, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 0, "damageMin": 34, "damageMax": 40, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.6},
      "level1": {"health": 620, "mana": 291, "armor": 2.33, "damageMin": 55, "damageMax": 61}
    },
    {
      "id": "drow_ranger", "name": "Drow Ranger", "attribute": "agility", "aliases": ["Drow", "Ranger", "Traxex", "дроу рейнджер", "дрова", "траксекс", "тракса"],
      "stats": {"strength": 16, "agility": 24, "intellect": 15, "strengthGain": 1.9, "agilityGain": 2.8, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 0, "damageMin": 27, "damageMax": 34, "moveSpeed": 310, "attackRange": 625, "attackRate": 1.7},
      "level1": {"health": 520, "mana": 255, "armor": 4.0, "damageMin": 51, "damageMax": 58}
    },
    {
      "id": "earth_spirit", "name": "Earth Spirit", "attribute": "strength", "aliases": ["Earth", "Spirit", "es", "Kaolin", "эрс спирит", "ес", "каолин", "земеля", "земля"],
      "stats": {"strength": 23, "agility": 17, "intellect": 17, "strengthGain": 3.8, "agilityGain": 2.4, "intellectGain": 2.1, "health": 200, "mana": 75, "armor": 0, "damageMin": 25, "damageMax": 29, "moveSpeed": 290, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 279, "armor": 2.83, "damageMin": 48, "damageMax": 52}
    },
    {
      "id": "earthshaker", "name": "Earthshaker", "attribute": "strength", "aliases": ["es", "Raigor", "эрсшейкер", "ес", "рейгор"],
      "stats": {"strength": 22, "agility": 12, "intellect": 18, "strengthGain": 3.7, "agilityGain": 1.4, "intellectGain": 2.1, "health": 200, "mana": 75, "armor": 2, "damageMin": 29, "damageMax": 39, "moveSpeed": 315, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 291, "armor": 4.0, "damageMin": 51, "damageMax": 61}
    },
    {
      "id": "elder_titan", "name": "Elder Titan", "attribute": "strength", "aliases": ["Elder", "Titan", "TC", "Cairne", "et", "элдер", "тайтан", "титан"],
      "stats": {"strength": 26, "agility": 16, "intellect": 23, "strengthGain": 3, "agilityGain": 1.8, "intellectGain": 1.6, "health": 200, "mana": 75, "armor": 0, "damageMin": 23, "damageMax": 33, "moveSpeed": 305, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 720, "mana": 351, "armor": 2.67, "damageMin": 49, "damageMax": 59}
    },
    {
      "id": "ember_spirit", "name": "Ember Spirit", "attribute": "agility", "aliases": ["Ember", "Spirit", "Xin", "es", "эмбер спирит", "син"],
      "stats": {"strength": 21, "agility": 21, "intellect": 20, "strengthGain": 2.5, "agilityGain": 3.2, "intellectGain": 2.2, "health": 200, "mana": 75, "armor": 0, "damageMin": 30, "damageMax": 34, "moveSpeed": 295, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 315, "armor": 3.5, "damageMin": 51, "damageMax": 55}
    },
    {
      "id": "enchantress", "name": "Enchantress", "attribute": "intellect", "aliases": ["Aiushtha", "энчантресс", "аюшта", "коза"],
      "stats": {"strength": 17, "agility": 19, "intellect": 22, "strengthGain": 2, "agilityGain": 2.1, "intellectGain": 4, "health": 200, "mana": 75, "armor": 1, "damageMin": 21, "damageMax": 31, "moveSpeed": 320, "attackRange": 575, "attackRate": 1.7},
      "level1": {"health": 540, "mana": 339, "armor": 4.17, "damageMin": 43, "damageMax": 53}
    },
    {
      "id": "enigma", "name": "Enigma", "attribute": "universal", "aliases": ["энигма"],
      "stats": {"strength": 21, "agility": 14, "intellect": 20, "strengthGain": 2.5, "agilityGain": 1, "intellectGain": 3.5, "health": 200, "mana": 75, "armor": 1, "damageMin": 19, "damageMax": 25, "moveSpeed": 280, "attackRange": 500, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 315, "armor": 3.33, "damageMin": 43.75, "damageMax": 49.75}
    },
    {
      "id": "faceless_void", "name": "Faceless Void", "attribute": "agility", "aliases": ["Faceless", "Void", "fv", "фейслесс", "фэйслесс", "войд", "дарктеррор"],
      "stats": {"strength": 20, "agility": 24, "intellect": 15, "strengthGain": 2.6, "agilityGain": 3.3, "intellectGain": 1.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 34, "damageMax": 40, "moveSpeed": 300, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 255, "armor": 4.0, "damageMin": 58, "damageMax": 64}
    },
    {
      "id": "grimstroke", "name": "Grimstroke", "attribute": "intellect", "aliases": ["gs", "гримстроук"],
      "stats": {"strength": 21, "agility": 18, "intellect": 25, "strengthGain": 2.4, "agilityGain": 1.9, "intellectGain": 3.8, "health": 200, "mana": 75, "armor": 0, "damageMin": 24, "damageMax": 28, "moveSpeed": 290, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 375, "armor": 3.0, "damageMin": 49, "damageMax": 53}
    },
    {
      "id": "gyrocopter", "name": "Gyrocopter", "attribute": "agility", "aliases": ["Aurel", "джайрокоптер", "гирокоптер", "аурел"],
      "stats": {"strength": 22, "agility": 25, "intellect": 21, "strengthGain": 2.5, "agilityGain": 3.4, "intellectGain": 2.4, "health": 200, "mana": 75, "armor": 1, "damageMin": 18, "damageMax": 24, "moveSpeed": 315, "attackRange": 365, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 327, "armor": 5.17, "damageMin": 43, "damageMax": 49}
    },
    {
      "id": "hoodwink", "name": "Hoodwink", "attribute": "agility", "aliases": ["squirrel", "hw", "худвинк", "белка"],
      "stats": {"strength": 16, "agility": 22, "intellect": 21, "strengthGain": 2, "agilityGain": 3.6, "intellectGain": 2.9, "health": 200, "mana": 75, "armor": 0, "damageMin": 25, "damageMax": 32, "moveSpeed": 315, "attackRange": 575, "attackRate": 2},
      "level1": {"health": 520, "mana": 327, "armor": 3.67, "damageMin": 47, "damageMax": 54}
    },
    {
      "id": "huskar", "name": "Huskar", "attribute": "strength", "aliases": ["хускар", "хусик"], "statNotes": ["Blood Magic убирает запас маны у Huskar."],
      "stats": {"strength": 22, "agility": 10, "intellect": 18, "strengthGain": 3.4, "agilityGain": 1.8, "intellectGain": 0, "health": 200, "mana": 0, "armor": 0, "damageMin": 21, "damageMax": 26, "moveSpeed": 290, "attackRange": 400, "attackRate": 1.6},
      "level1": {"health": 640, "mana": 0, "armor": 1.67, "damageMin": 43, "damageMax": 48}
    },
    {
      "id": "invoker", "name": "Invoker", "attribute": "intellect", "aliases": ["kid", "инвокер", "карл"],
      "stats": {"strength": 19, "agility": 14, "intellect": 22, "strengthGain": 2.5, "agilityGain": 2, "intellectGain": 4, "health": 200, "mana": 75, "armor": -1, "damageMin": 19, "damageMax": 25, "moveSpeed": 280, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 339, "armor": 1.33, "damageMin": 41, "damageMax": 47}
    },
    {
      "id": "wisp", "name": "Io", "attribute": "universal", "aliases": ["ио", "висп"],
      "stats": {"strength": 19, "agility": 14, "intellect": 21, "strengthGain": 3, "agilityGain": 1.6, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 1, "damageMin": 21, "damageMax": 27, "moveSpeed": 320, "attackRange": 500, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 327, "armor": 3.33, "damageMin": 45.3, "damageMax": 51.3}
    },
    {
      "id": "jakiro", "name": "Jakiro", "attribute": "intellect", "aliases": ["thd", "twin headed dragon", "джакиро", "тхд"],
      "stats": {"strength": 25, "agility": 15, "intellect": 26, "strengthGain": 2.8, "agilityGain": 1.2, "intellectGain": 3.3, "health": 200, "mana": 75, "armor": 1, "damageMin": 27, "damageMax": 35, "moveSpeed": 290, "attackRange": 400, "attackRate": 1.7},
      "level1": {"health": 700, "mana": 387, "armor": 3.5, "damageMin": 53, "damageMax": 61}
    },
    {
      "id": "juggernaut", "name": "Juggernaut", "attribute": "agility", "aliases": ["Yurnero", "джаггернаут", "джага", "юрнеро"],
      "stats": {"strength": 20, "agility": 32, "intellect": 14, "strengthGain": 2, "agilityGain": 2.8, "intellectGain": 1.4, "health": 200, "mana": 75, "armor": 0, "damageMin": 22, "damageMax": 24, "moveSpeed": 305, "attackRange": 150, "attackRate": 1.4},
      "level1": {"health": 600, "mana": 243, "armor": 5.33, "damageMin": 54, "damageMax": 56}
    },
    {
      "id": "keeper_of_the_light", "name": "Keeper of the Light", "attribute": "intellect", "aliases": ["Keeper", "of", "the", "Light", "keeper", "ezalor", "kotl", "кипер оф зе лайт", "котл", "котёл", "эзалор"],
      "stats": {"strength": 18, "agility": 15, "intellect": 24, "strengthGain": 2.3, "agilityGain": 1.6, "intellectGain": 3.3, "health": 200, "mana": 75, "armor": 0, "damageMin": 20, "damageMax": 27, "moveSpeed": 310, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 560, "mana": 363, "armor": 2.5, "damageMin": 44, "damageMax": 51}
    },
    {
      "id": "kez", "name": "Kez", "attribute": "agility", "aliases": ["bird samurai", "kestrel", "кез", "самурай", "кестрель", "казурай", "попугай"],
      "stats": {"strength": 20, "agility": 27, "intellect": 18, "strengthGain": 2.8, "agilityGain": 3.5, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": 1, "damageMin": 22, "damageMax": 28, "moveSpeed": 310, "attackRange": 225, "attackRate": 1.9},
      "level1": {"health": 600, "mana": 291, "armor": 5.5, "damageMin": 49, "damageMax": 55}
    },
    {
      "id": "kunkka", "name": "Kunkka", "attribute": "strength", "aliases": ["Admiral", "кункка", "адмирал"],
      "stats": {"strength": 24, "agility": 14, "intellect": 18, "strengthGain": 3.6, "agilityGain": 1.6, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 2, "damageMin": 30, "damageMax": 36, "moveSpeed": 315, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 680, "mana": 291, "armor": 4.33, "damageMin": 54, "damageMax": 60}
    },
    {
      "id": "largo", "name": "Largo", "attribute": "strength", "aliases": ["bard", "frog", "ларго", "бард", "лягушка", "жаба", "лягух"],
      "stats": {"strength": 24, "agility": 14, "intellect": 21, "strengthGain": 3.6, "agilityGain": 1.3, "intellectGain": 2.6, "health": 200, "mana": 75, "armor": 2, "damageMin": 37, "damageMax": 43, "moveSpeed": 290, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 680, "mana": 327, "armor": 4.33, "damageMin": 61, "damageMax": 67}
    },
    {
      "id": "legion_commander", "name": "Legion Commander", "attribute": "strength", "aliases": ["Legion", "Commander", "Tresdin", "lc", "лиджен", "коммандер", "легионка", "лега", "лц", "тресдин"],
      "stats": {"strength": 25, "agility": 18, "intellect": 20, "strengthGain": 2.8, "agilityGain": 1.7, "intellectGain": 2.2, "health": 200, "mana": 75, "armor": -1, "damageMin": 33, "damageMax": 37, "moveSpeed": 325, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 700, "mana": 315, "armor": 2.0, "damageMin": 58, "damageMax": 62}
    },
    {
      "id": "leshrac", "name": "Leshrac", "attribute": "intellect", "aliases": ["ts", "лешрак", "леший", "олень"],
      "stats": {"strength": 20, "agility": 17, "intellect": 22, "strengthGain": 2.5, "agilityGain": 2.5, "intellectGain": 3.5, "health": 200, "mana": 75, "armor": 1, "damageMin": 27, "damageMax": 33, "moveSpeed": 325, "attackRange": 575, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 339, "armor": 3.83, "damageMin": 49, "damageMax": 55}
    },
    {
      "id": "lich", "name": "Lich", "attribute": "intellect", "aliases": ["Ethreain", "лич", "этриан"],
      "stats": {"strength": 20, "agility": 17, "intellect": 28, "strengthGain": 2.1, "agilityGain": 1.7, "intellectGain": 3.4, "health": 200, "mana": 75, "armor": -1, "damageMin": 24, "damageMax": 33, "moveSpeed": 290, "attackRange": 550, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 411, "armor": 1.83, "damageMin": 52, "damageMax": 61}
    },
    {
      "id": "life_stealer", "name": "Lifestealer", "attribute": "strength", "aliases": ["ls", "Naix", "лайфстилер", "найкс", "нэйкс", "гуля"],
      "stats": {"strength": 23, "agility": 15, "intellect": 15, "strengthGain": 2.4, "agilityGain": 1.9, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 1, "damageMin": 23, "damageMax": 29, "moveSpeed": 320, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 255, "armor": 3.5, "damageMin": 46, "damageMax": 52}
    },
    {
      "id": "lina", "name": "Lina", "attribute": "intellect", "aliases": ["slayer", "лина"],
      "stats": {"strength": 21, "agility": 21, "intellect": 28, "strengthGain": 2.4, "agilityGain": 2.6, "intellectGain": 4, "health": 200, "mana": 75, "armor": 0, "damageMin": 21, "damageMax": 29, "moveSpeed": 290, "attackRange": 670, "attackRate": 1.6},
      "level1": {"health": 620, "mana": 411, "armor": 3.5, "damageMin": 49, "damageMax": 57}
    },
    {
      "id": "lion", "name": "Lion", "attribute": "intellect", "aliases": ["Demon Witch", "лайон", "лион"],
      "stats": {"strength": 18, "agility": 18, "intellect": 19, "strengthGain": 2.4, "agilityGain": 1.7, "intellectGain": 3.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 29, "damageMax": 35, "moveSpeed": 290, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 560, "mana": 303, "armor": 3.0, "damageMin": 48, "damageMax": 54}
    },
    {
      "id": "lone_druid", "name": "Lone Druid", "attribute": "agility", "aliases": ["Lone", "Druid", "ld", "bear", "Sylla", "лоун друид", "лд", "медведь", "силла"],
      "stats": {"strength": 20, "agility": 22, "intellect": 13, "strengthGain": 2.7, "agilityGain": 2.8, "intellectGain": 1.4, "health": 200, "mana": 75, "armor": 0, "damageMin": 22, "damageMax": 26, "moveSpeed": 300, "attackRange": 550, "attackRate": 1.6},
      "level1": {"health": 600, "mana": 231, "armor": 3.67, "damageMin": 44, "damageMax": 48}
    },
    {
      "id": "luna", "name": "Luna", "attribute": "agility", "aliases": ["Moon Rider", "луна"],
      "stats": {"strength": 21, "agility": 24, "intellect": 23, "strengthGain": 2.2, "agilityGain": 3.2, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": 2, "damageMin": 26, "damageMax": 32, "moveSpeed": 325, "attackRange": 330, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 351, "armor": 6.0, "damageMin": 50, "damageMax": 56}
    },
    {
      "id": "lycan", "name": "Lycan", "attribute": "strength", "aliases": ["Banehallow", "wolf", "лайкан", "волк", "ликантроп", "бейнхаллоу"],
      "stats": {"strength": 28, "agility": 18, "intellect": 23, "strengthGain": 3.4, "agilityGain": 1.7, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 0, "damageMin": 24, "damageMax": 29, "moveSpeed": 305, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 760, "mana": 351, "armor": 3.0, "damageMin": 52, "damageMax": 57}
    },
    {
      "id": "magnataur", "name": "Magnus", "attribute": "universal", "aliases": ["магнус", "автобус"],
      "stats": {"strength": 24, "agility": 14, "intellect": 20, "strengthGain": 3.1, "agilityGain": 2.2, "intellectGain": 2.1, "health": 200, "mana": 75, "armor": 1, "damageMin": 31, "damageMax": 39, "moveSpeed": 305, "attackRange": 200, "attackRate": 1.8},
      "level1": {"health": 680, "mana": 315, "armor": 3.33, "damageMin": 57.1, "damageMax": 65.1}
    },
    {
      "id": "marci", "name": "Marci", "attribute": "universal", "aliases": ["марси"],
      "stats": {"strength": 23, "agility": 22, "intellect": 19, "strengthGain": 3.2, "agilityGain": 2.2, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": 0, "damageMin": 29, "damageMax": 33, "moveSpeed": 315, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 303, "armor": 3.67, "damageMin": 57.8, "damageMax": 61.8}
    },
    {
      "id": "mars", "name": "Mars", "attribute": "strength", "aliases": ["марс"],
      "stats": {"strength": 23, "agility": 18, "intellect": 21, "strengthGain": 3.7, "agilityGain": 1.7, "intellectGain": 2.4, "health": 200, "mana": 75, "armor": 0, "damageMin": 26, "damageMax": 34, "moveSpeed": 310, "attackRange": 250, "attackRate": 1.8},
      "level1": {"health": 660, "mana": 327, "armor": 3.0, "damageMin": 49, "damageMax": 57}
    },
    {
      "id": "medusa", "name": "Medusa", "attribute": "agility", "aliases": ["gorgon", "медуза", "горгона"],
      "stats": {"strength": 0, "agility": 22, "intellect": 26, "strengthGain": 0, "agilityGain": 3.6, "intellectGain": 3.6, "health": 200, "mana": 75, "armor": -1, "damageMin": 26, "damageMax": 32, "moveSpeed": 275, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 200, "mana": 387, "armor": 2.67, "damageMin": 48, "damageMax": 54}
    },
    {
      "id": "mirana", "name": "Mirana", "attribute": "agility", "aliases": ["Princess", "Moon", "potm", "мирана", "потма"],
      "stats": {"strength": 20, "agility": 26, "intellect": 22, "strengthGain": 2.2, "agilityGain": 3.1, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": -2, "damageMin": 22, "damageMax": 28, "moveSpeed": 285, "attackRange": 630, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 339, "armor": 2.33, "damageMin": 48, "damageMax": 54}
    },
    {
      "id": "monkey_king", "name": "Monkey King", "attribute": "agility", "aliases": ["Monkey", "King", "mk", "Sun Wukong", "манки кинг", "мк", "сунь укун", "царь", "король", "обезьяна"],
      "stats": {"strength": 19, "agility": 23, "intellect": 20, "strengthGain": 2.8, "agilityGain": 3.7, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 1, "damageMin": 29, "damageMax": 33, "moveSpeed": 300, "attackRange": 300, "attackRate": 1.6},
      "level1": {"health": 580, "mana": 315, "armor": 4.83, "damageMin": 52, "damageMax": 56}
    },
    {
      "id": "morphling", "name": "Morphling", "attribute": "agility", "aliases": [".wav", "морфлинг", "водичка"],
      "stats": {"strength": 16, "agility": 33, "intellect": 19, "strengthGain": 2.8, "agilityGain": 4.2, "intellectGain": 2, "health": 200, "mana": 75, "armor": -1, "damageMin": 12, "damageMax": 21, "moveSpeed": 285, "attackRange": 350, "attackRate": 1.5},
      "level1": {"health": 520, "mana": 303, "armor": 4.5, "damageMin": 45, "damageMax": 54}
    },
    {
      "id": "muerta", "name": "Muerta", "attribute": "intellect", "aliases": ["муэрта"],
      "stats": {"strength": 19, "agility": 21, "intellect": 23, "strengthGain": 2, "agilityGain": 2.7, "intellectGain": 3.6, "health": 200, "mana": 75, "armor": 0, "damageMin": 28, "damageMax": 31, "moveSpeed": 295, "attackRange": 575, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 351, "armor": 3.5, "damageMin": 51, "damageMax": 54}
    },
    {
      "id": "naga_siren", "name": "Naga Siren", "attribute": "agility", "aliases": ["Naga", "Siren", "naga", "Slithice", "нага", "сайрен", "сирена", "слизис"],
      "stats": {"strength": 21, "agility": 22, "intellect": 19, "strengthGain": 2.4, "agilityGain": 3.4, "intellectGain": 2, "health": 200, "mana": 75, "armor": 1, "damageMin": 23, "damageMax": 25, "moveSpeed": 330, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 303, "armor": 4.67, "damageMin": 45, "damageMax": 47}
    },
    {
      "id": "furion", "name": "Nature's Prophet", "attribute": "universal", "aliases": ["Nature's", "Prophet", "np", "нейчурс", "нейчерс", "профет", "нп", "фура", "натуральный", "проповедник"],
      "stats": {"strength": 19, "agility": 14, "intellect": 22, "strengthGain": 2.6, "agilityGain": 2.6, "intellectGain": 3.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 20, "damageMax": 26, "moveSpeed": 295, "attackRange": 600, "attackRate": 1.5},
      "level1": {"health": 580, "mana": 339, "armor": 2.33, "damageMin": 44.75, "damageMax": 50.75}
    },
    {
      "id": "necrolyte", "name": "Necrophos", "attribute": "intellect", "aliases": ["Rotundjere", "некрофос", "ротундйер", "дед"],
      "stats": {"strength": 18, "agility": 12, "intellect": 23, "strengthGain": 2.3, "agilityGain": 1.3, "intellectGain": 2.7, "health": 200, "mana": 75, "armor": 2, "damageMin": 26, "damageMax": 30, "moveSpeed": 280, "attackRange": 500, "attackRate": 1.7},
      "level1": {"health": 560, "mana": 351, "armor": 4.0, "damageMin": 49, "damageMax": 53}
    },
    {
      "id": "night_stalker", "name": "Night Stalker", "attribute": "strength", "aliases": ["Night", "Stalker", "ns", "Balanar", "найт сталкер", "нс", "баланар"],
      "stats": {"strength": 23, "agility": 18, "intellect": 15, "strengthGain": 3, "agilityGain": 2.2, "intellectGain": 1.6, "health": 200, "mana": 75, "armor": 2, "damageMin": 40, "damageMax": 44, "moveSpeed": 295, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 255, "armor": 5.0, "damageMin": 63, "damageMax": 67}
    },
    {
      "id": "nyx_assassin", "name": "Nyx Assassin", "attribute": "universal", "aliases": ["Nyx", "Assassin", "na", "никс", "нюкс", "ассассин", "ассасин", "жук"],
      "stats": {"strength": 17, "agility": 18, "intellect": 21, "strengthGain": 2.7, "agilityGain": 2.9, "intellectGain": 2.6, "health": 200, "mana": 75, "armor": 1, "damageMin": 26, "damageMax": 30, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 540, "mana": 327, "armor": 4.0, "damageMin": 51.2, "damageMax": 55.2}
    },
    {
      "id": "ogre_magi", "name": "Ogre Magi", "attribute": "strength", "aliases": ["Ogre", "Magi", "om", "огр", "маг", "аггрон камнелом"],
      "stats": {"strength": 26, "agility": 14, "intellect": 0, "strengthGain": 4, "agilityGain": 1.5, "intellectGain": 0, "health": 200, "mana": 120, "armor": 4, "damageMin": 45, "damageMax": 51, "moveSpeed": 295, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 720, "mana": 120, "armor": 6.33, "damageMin": 71, "damageMax": 77}
    },
    {
      "id": "omniknight", "name": "Omniknight", "attribute": "strength", "aliases": ["Purist Thunderwrath", "омнинайт", "омник", "рыцарь всезнания", "ревнитель громобой"],
      "stats": {"strength": 22, "agility": 15, "intellect": 18, "strengthGain": 3.1, "agilityGain": 1.5, "intellectGain": 2.1, "health": 200, "mana": 75, "armor": 2, "damageMin": 31, "damageMax": 41, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 291, "armor": 4.5, "damageMin": 53, "damageMax": 63}
    },
    {
      "id": "oracle", "name": "Oracle", "attribute": "intellect", "aliases": ["ora", "Nerif", "Zoracle", "Xoracle", "оракл", "оракул", "нериф"],
      "stats": {"strength": 20, "agility": 15, "intellect": 26, "strengthGain": 2.2, "agilityGain": 1.7, "intellectGain": 3.6, "health": 200, "mana": 75, "armor": 1, "damageMin": 13, "damageMax": 19, "moveSpeed": 295, "attackRange": 625, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 387, "armor": 3.5, "damageMin": 39, "damageMax": 45}
    },
    {
      "id": "obsidian_destroyer", "name": "Outworld Destroyer", "attribute": "intellect", "aliases": ["Outworld", "Destroyer", "od", "Harbinger", "од", "аутворлд дестроер", "предвестник"],
      "stats": {"strength": 21, "agility": 17, "intellect": 30, "strengthGain": 2.7, "agilityGain": 1.6, "intellectGain": 4.2, "health": 200, "mana": 75, "armor": 0, "damageMin": 23, "damageMax": 32, "moveSpeed": 315, "attackRange": 450, "attackRate": 1.9},
      "level1": {"health": 620, "mana": 435, "armor": 2.83, "damageMin": 53, "damageMax": 62}
    },
    {
      "id": "pangolier", "name": "Pangolier", "attribute": "universal", "aliases": ["ar", "пангольер", "донте панлин"],
      "stats": {"strength": 20, "agility": 17, "intellect": 16, "strengthGain": 2.7, "agilityGain": 3.2, "intellectGain": 2.5, "health": 200, "mana": 75, "armor": 1, "damageMin": 26, "damageMax": 32, "moveSpeed": 300, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 267, "armor": 3.83, "damageMin": 49.85, "damageMax": 55.85}
    },
    {
      "id": "phantom_assassin", "name": "Phantom Assassin", "attribute": "agility", "aliases": ["Phantom", "Assassin", "pa", "mortred", "фантом", "фэнтом", "ассассин", "ассасин", "фантомка", "мортред", "мортра"],
      "stats": {"strength": 19, "agility": 22, "intellect": 15, "strengthGain": 2.2, "agilityGain": 3.4, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 1, "damageMin": 35, "damageMax": 37, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 255, "armor": 4.67, "damageMin": 57, "damageMax": 59}
    },
    {
      "id": "phantom_lancer", "name": "Phantom Lancer", "attribute": "agility", "aliases": ["Phantom", "Lancer", "pl", "Azwraith", "фантом", "фэнтом", "лансер", "лэнсер", "пл", "азраф"],
      "stats": {"strength": 21, "agility": 26, "intellect": 21, "strengthGain": 2.2, "agilityGain": 3.2, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 0, "damageMin": 26, "damageMax": 36, "moveSpeed": 285, "attackRange": 225, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 327, "armor": 4.33, "damageMin": 52, "damageMax": 62}
    },
    {
      "id": "phoenix", "name": "Phoenix", "attribute": "strength", "aliases": ["ph", "феникс"],
      "stats": {"strength": 23, "agility": 12, "intellect": 16, "strengthGain": 3.3, "agilityGain": 1.5, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": -1, "damageMin": 21, "damageMax": 31, "moveSpeed": 280, "attackRange": 500, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 267, "armor": 1.0, "damageMin": 44, "damageMax": 54}
    },
    {
      "id": "primal_beast", "name": "Primal Beast", "attribute": "strength", "aliases": ["Primal", "Beast", "pb", "праймал бист", "динозавр"],
      "stats": {"strength": 26, "agility": 15, "intellect": 16, "strengthGain": 4.3, "agilityGain": 1, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 2, "damageMin": 36, "damageMax": 48, "moveSpeed": 305, "attackRange": 150, "attackRate": 1.9},
      "level1": {"health": 720, "mana": 267, "armor": 4.5, "damageMin": 62, "damageMax": 74}
    },
    {
      "id": "puck", "name": "Puck", "attribute": "intellect", "aliases": ["Faerie Dragon", "fd", "пак"],
      "stats": {"strength": 17, "agility": 16, "intellect": 23, "strengthGain": 2.4, "agilityGain": 2.1, "intellectGain": 3.8, "health": 200, "mana": 75, "armor": 0, "damageMin": 22, "damageMax": 30, "moveSpeed": 290, "attackRange": 550, "attackRate": 1.7},
      "level1": {"health": 540, "mana": 351, "armor": 2.67, "damageMin": 45, "damageMax": 53}
    },
    {
      "id": "pudge", "name": "Pudge", "attribute": "strength", "aliases": ["Toy Butcher", "падж", "пудж", "мясник", "плюшевый", "бучка", "бачер", "паджеро", "пудге", "пудочка"],
      "stats": {"strength": 25, "agility": 13, "intellect": 16, "strengthGain": 3, "agilityGain": 1.4, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 0, "damageMin": 45, "damageMax": 51, "moveSpeed": 280, "attackRange": 175, "attackRate": 1.7},
      "level1": {"health": 700, "mana": 267, "armor": 2.17, "damageMin": 70, "damageMax": 76}
    },
    {
      "id": "pugna", "name": "Pugna", "attribute": "intellect", "aliases": ["пугна", "пагна"],
      "stats": {"strength": 19, "agility": 16, "intellect": 29, "strengthGain": 2, "agilityGain": 1.5, "intellectGain": 4.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 21, "damageMax": 28, "moveSpeed": 325, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 423, "armor": 2.67, "damageMin": 50, "damageMax": 57}
    },
    {
      "id": "queenofpain", "name": "Queen of Pain", "attribute": "intellect", "aliases": ["Queen", "of", "Pain", "qop", "Akasha", "квин оф", "пэйн", "пейн", "квопа", "акаша"],
      "stats": {"strength": 20, "agility": 20, "intellect": 25, "strengthGain": 2.4, "agilityGain": 2.5, "intellectGain": 3.7, "health": 200, "mana": 75, "armor": 0, "damageMin": 26, "damageMax": 32, "moveSpeed": 290, "attackRange": 550, "attackRate": 1.5},
      "level1": {"health": 600, "mana": 375, "armor": 3.33, "damageMin": 51, "damageMax": 57}
    },
    {
      "id": "razor", "name": "Razor", "attribute": "agility", "aliases": ["Lightning Revenant", "рейзор", "рэйзор", "разор"],
      "stats": {"strength": 22, "agility": 24, "intellect": 21, "strengthGain": 2.8, "agilityGain": 2.8, "intellectGain": 2.2, "health": 200, "mana": 75, "armor": 0, "damageMin": 20, "damageMax": 32, "moveSpeed": 280, "attackRange": 475, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 327, "armor": 4.0, "damageMin": 44, "damageMax": 56}
    },
    {
      "id": "riki", "name": "Riki", "attribute": "agility", "aliases": ["Stealth Assassin", "sa", "рикимару"],
      "stats": {"strength": 18, "agility": 26, "intellect": 14, "strengthGain": 2, "agilityGain": 2.4, "intellectGain": 1.3, "health": 200, "mana": 75, "armor": 0, "damageMin": 22, "damageMax": 26, "moveSpeed": 315, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 560, "mana": 243, "armor": 4.33, "damageMin": 48, "damageMax": 52}
    },
    {
      "id": "rubick", "name": "Rubick", "attribute": "intellect", "aliases": ["рубик", "рубен"],
      "stats": {"strength": 21, "agility": 23, "intellect": 24, "strengthGain": 2, "agilityGain": 2.2, "intellectGain": 3.7, "health": 200, "mana": 75, "armor": 1, "damageMin": 25, "damageMax": 31, "moveSpeed": 290, "attackRange": 550, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 363, "armor": 4.83, "damageMin": 49, "damageMax": 55}
    },
    {
      "id": "sand_king", "name": "Sand King", "attribute": "universal", "aliases": ["Sand", "King", "sk", "Crixalis", "сэнд кинг", "ск", "криксалис", "король", "скорпион", "песок"],
      "stats": {"strength": 23, "agility": 19, "intellect": 17, "strengthGain": 2.5, "agilityGain": 2, "intellectGain": 2, "health": 200, "mana": 75, "armor": 1, "damageMin": 19, "damageMax": 29, "moveSpeed": 290, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 279, "armor": 4.17, "damageMin": 45.55, "damageMax": 55.55}
    },
    {
      "id": "shadow_demon", "name": "Shadow Demon", "attribute": "intellect", "aliases": ["Shadow", "Demon", "sd", "шадоу", "шедоу", "шэдоу", "демон", "шд"],
      "stats": {"strength": 23, "agility": 18, "intellect": 22, "strengthGain": 2.6, "agilityGain": 2.2, "intellectGain": 3.6, "health": 200, "mana": 75, "armor": 0, "damageMin": 29, "damageMax": 33, "moveSpeed": 290, "attackRange": 500, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 339, "armor": 3.0, "damageMin": 51, "damageMax": 55}
    },
    {
      "id": "nevermore", "name": "Shadow Fiend", "attribute": "agility", "aliases": ["Shadow", "Fiend", "sf", "шадоу", "шэдоу", "шедоу", "финд", "сф", "невермор"],
      "stats": {"strength": 19, "agility": 25, "intellect": 16, "strengthGain": 2.7, "agilityGain": 3.6, "intellectGain": 2.2, "health": 200, "mana": 75, "armor": 0, "damageMin": 16, "damageMax": 22, "moveSpeed": 305, "attackRange": 525, "attackRate": 1.6},
      "level1": {"health": 580, "mana": 267, "armor": 4.17, "damageMin": 41, "damageMax": 47}
    },
    {
      "id": "shadow_shaman", "name": "Shadow Shaman", "attribute": "intellect", "aliases": ["Shadow", "Shaman", "ss", "Rhasta", "шедоу", "шэдоу", "шадоу", "шаман", "раста"],
      "stats": {"strength": 20, "agility": 16, "intellect": 23, "strengthGain": 2.3, "agilityGain": 1.6, "intellectGain": 3.3, "health": 200, "mana": 75, "armor": 2, "damageMin": 40, "damageMax": 47, "moveSpeed": 285, "attackRange": 400, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 351, "armor": 4.67, "damageMin": 63, "damageMax": 70}
    },
    {
      "id": "silencer", "name": "Silencer", "attribute": "intellect", "aliases": ["Nortrom", "сайленсер", "нортром", "сало"],
      "stats": {"strength": 19, "agility": 22, "intellect": 25, "strengthGain": 2.2, "agilityGain": 2.2, "intellectGain": 2.9, "health": 200, "mana": 75, "armor": 0, "damageMin": 23, "damageMax": 30, "moveSpeed": 300, "attackRange": 600, "attackRate": 1.6},
      "level1": {"health": 580, "mana": 375, "armor": 3.67, "damageMin": 48, "damageMax": 55}
    },
    {
      "id": "skywrath_mage", "name": "Skywrath Mage", "attribute": "intellect", "aliases": ["Skywrath", "Mage", "sm", "Dragonus", "скайрас", "мейдж", "маг", "драгонус", "петух"],
      "stats": {"strength": 22, "agility": 13, "intellect": 25, "strengthGain": 2, "agilityGain": 0.8, "intellectGain": 4.1, "health": 200, "mana": 75, "armor": -2, "damageMin": 16, "damageMax": 26, "moveSpeed": 325, "attackRange": 625, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 375, "armor": 0.17, "damageMin": 41, "damageMax": 51}
    },
    {
      "id": "slardar", "name": "Slardar", "attribute": "strength", "aliases": ["Slithereen Guard", "слардар", "селёдка", "селедка"],
      "stats": {"strength": 21, "agility": 17, "intellect": 15, "strengthGain": 3.4, "agilityGain": 2.1, "intellectGain": 1.5, "health": 200, "mana": 75, "armor": 2, "damageMin": 30, "damageMax": 38, "moveSpeed": 300, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 255, "armor": 4.83, "damageMin": 51, "damageMax": 59}
    },
    {
      "id": "slark", "name": "Slark", "attribute": "agility", "aliases": ["сларк"],
      "stats": {"strength": 20, "agility": 21, "intellect": 16, "strengthGain": 2.1, "agilityGain": 1.5, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": 0, "damageMin": 35, "damageMax": 41, "moveSpeed": 300, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 267, "armor": 3.5, "damageMin": 56, "damageMax": 62}
    },
    {
      "id": "snapfire", "name": "Snapfire", "attribute": "universal", "aliases": ["snap", "mortimer", "снэпфайр", "снэпфаер", "снэпка", "бабка", "мортимер", "беатрикс"],
      "stats": {"strength": 21, "agility": 16, "intellect": 21, "strengthGain": 3.5, "agilityGain": 1.9, "intellectGain": 2.2, "health": 200, "mana": 75, "armor": 1, "damageMin": 27, "damageMax": 33, "moveSpeed": 300, "attackRange": 400, "attackRate": 1.8},
      "level1": {"health": 620, "mana": 327, "armor": 3.67, "damageMin": 53.1, "damageMax": 59.1}
    },
    {
      "id": "sniper", "name": "Sniper", "attribute": "agility", "aliases": ["Kardel Sharpeye", "снайпер", "кардел остроглаз"],
      "stats": {"strength": 19, "agility": 27, "intellect": 15, "strengthGain": 2, "agilityGain": 3.2, "intellectGain": 2.6, "health": 200, "mana": 75, "armor": 0, "damageMin": 13, "damageMax": 19, "moveSpeed": 285, "attackRange": 550, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 255, "armor": 4.5, "damageMin": 40, "damageMax": 46}
    },
    {
      "id": "spectre", "name": "Spectre", "attribute": "agility", "aliases": ["Mercurial", "спектра", "меркуриал"],
      "stats": {"strength": 22, "agility": 29, "intellect": 16, "strengthGain": 2.3, "agilityGain": 2.3, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 0, "damageMin": 23, "damageMax": 27, "moveSpeed": 295, "attackRange": 150, "attackRate": 1.8},
      "level1": {"health": 640, "mana": 267, "armor": 4.83, "damageMin": 52, "damageMax": 56}
    },
    {
      "id": "spirit_breaker", "name": "Spirit Breaker", "attribute": "strength", "aliases": ["Spirit", "Breaker", "sb", "Barathrum", "спирит брейкер", "баратрум", "корова"],
      "stats": {"strength": 28, "agility": 17, "intellect": 14, "strengthGain": 3.3, "agilityGain": 1.7, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 1, "damageMin": 34, "damageMax": 44, "moveSpeed": 295, "attackRange": 170, "attackRate": 1.9},
      "level1": {"health": 760, "mana": 243, "armor": 3.83, "damageMin": 62, "damageMax": 72}
    },
    {
      "id": "storm_spirit", "name": "Storm Spirit", "attribute": "intellect", "aliases": ["Storm", "Spirit", "ss", "raijin", "thunderkeg", "шторм", "сторм", "спирит", "райдзин громокег"],
      "stats": {"strength": 21, "agility": 22, "intellect": 24, "strengthGain": 2, "agilityGain": 2.6, "intellectGain": 3.7, "health": 200, "mana": 75, "armor": 1, "damageMin": 23, "damageMax": 36, "moveSpeed": 285, "attackRange": 480, "attackRate": 1.6},
      "level1": {"health": 620, "mana": 363, "armor": 4.67, "damageMin": 47, "damageMax": 60}
    },
    {
      "id": "sven", "name": "Sven", "attribute": "strength", "aliases": ["Rogue Knight", "свен", "мятежный рыцарь"],
      "stats": {"strength": 24, "agility": 18, "intellect": 16, "strengthGain": 3.5, "agilityGain": 2.2, "intellectGain": 1.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 37, "damageMax": 39, "moveSpeed": 325, "attackRange": 150, "attackRate": 1.9},
      "level1": {"health": 680, "mana": 267, "armor": 3.0, "damageMin": 61, "damageMax": 63}
    },
    {
      "id": "techies", "name": "Techies", "attribute": "universal", "aliases": ["Squee", "Spleen", "Spoon", "текиз", "текис", "течис", "течка", "скви", "сплин", "спун", "минёры", "минеры"],
      "stats": {"strength": 19, "agility": 16, "intellect": 25, "strengthGain": 2.6, "agilityGain": 1.8, "intellectGain": 2.7, "health": 200, "mana": 75, "armor": 2, "damageMin": 20, "damageMax": 22, "moveSpeed": 310, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 375, "armor": 4.67, "damageMin": 47.0, "damageMax": 49.0}
    },
    {
      "id": "templar_assassin", "name": "Templar Assassin", "attribute": "agility", "aliases": ["Templar", "Assassin", "ta", "Lanaya", "темплар", "ассассин", "ассасин", "ланайя", "та", "темпларка"],
      "stats": {"strength": 21, "agility": 23, "intellect": 20, "strengthGain": 2.4, "agilityGain": 3.4, "intellectGain": 2.2, "health": 200, "mana": 75, "armor": 0, "damageMin": 28, "damageMax": 33, "moveSpeed": 315, "attackRange": 250, "attackRate": 1.6},
      "level1": {"health": 620, "mana": 315, "armor": 3.83, "damageMin": 51, "damageMax": 56}
    },
    {
      "id": "terrorblade", "name": "Terrorblade", "attribute": "agility", "aliases": ["tb", "террорблейд", "тб"],
      "stats": {"strength": 18, "agility": 23, "intellect": 19, "strengthGain": 2, "agilityGain": 4, "intellectGain": 1.6, "health": 200, "mana": 75, "armor": 6, "damageMin": 26, "damageMax": 32, "moveSpeed": 315, "attackRange": 150, "attackRate": 1.5},
      "level1": {"health": 560, "mana": 303, "armor": 9.83, "damageMin": 49, "damageMax": 55}
    },
    {
      "id": "tidehunter", "name": "Tidehunter", "attribute": "strength", "aliases": ["th", "Leviathan", "тайдхантер", "левиафан", "тх", "арбуз"],
      "stats": {"strength": 25, "agility": 15, "intellect": 20, "strengthGain": 3.7, "agilityGain": 1.5, "intellectGain": 1.7, "health": 200, "mana": 75, "armor": 0, "damageMin": 25, "damageMax": 31, "moveSpeed": 300, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 700, "mana": 315, "armor": 2.5, "damageMin": 50, "damageMax": 56}
    },
    {
      "id": "shredder", "name": "Timbersaw", "attribute": "strength", "aliases": ["Rizzrack", "тимберсо", "риззрак", "древопил"],
      "stats": {"strength": 23, "agility": 13, "intellect": 24, "strengthGain": 3.6, "agilityGain": 1.8, "intellectGain": 2.7, "health": 200, "mana": 75, "armor": 0, "damageMin": 25, "damageMax": 29, "moveSpeed": 280, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 363, "armor": 2.17, "damageMin": 48, "damageMax": 52}
    },
    {
      "id": "tinker", "name": "Tinker", "attribute": "intellect", "aliases": ["Boush", "тинкер", "боуш", "механик"],
      "stats": {"strength": 20, "agility": 17, "intellect": 30, "strengthGain": 2.3, "agilityGain": 1.4, "intellectGain": 3.3, "health": 200, "mana": 75, "armor": 2, "damageMin": 22, "damageMax": 28, "moveSpeed": 305, "attackRange": 500, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 435, "armor": 4.83, "damageMin": 52, "damageMax": 58}
    },
    {
      "id": "tiny", "name": "Tiny", "attribute": "strength", "aliases": ["Stone Giant", "тини", "тайни", "камень"],
      "stats": {"strength": 30, "agility": 0, "intellect": 19, "strengthGain": 4.2, "agilityGain": 0, "intellectGain": 2.4, "health": 200, "mana": 75, "armor": 0, "damageMin": 31, "damageMax": 37, "moveSpeed": 275, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 800, "mana": 303, "armor": 0.0, "damageMin": 61, "damageMax": 67}
    },
    {
      "id": "treant", "name": "Treant Protector", "attribute": "strength", "aliases": ["Protector", "трент", "трэнт", "протектор", "руфтреллен"],
      "stats": {"strength": 25, "agility": 15, "intellect": 17, "strengthGain": 3.4, "agilityGain": 1.8, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 1, "damageMin": 60, "damageMax": 68, "moveSpeed": 280, "attackRange": 150, "attackRate": 1.9},
      "level1": {"health": 700, "mana": 279, "armor": 3.5, "damageMin": 85, "damageMax": 93}
    },
    {
      "id": "troll_warlord", "name": "Troll Warlord", "attribute": "agility", "aliases": ["Troll", "Warlord", "troll", "jahrakal", "тролль", "варлорд", "джаракал"],
      "stats": {"strength": 21, "agility": 24, "intellect": 13, "strengthGain": 2.5, "agilityGain": 3.3, "intellectGain": 1, "health": 200, "mana": 75, "armor": -1, "damageMin": 27, "damageMax": 35, "moveSpeed": 290, "attackRange": 500, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 231, "armor": 3.0, "damageMin": 51, "damageMax": 59}
    },
    {
      "id": "tusk", "name": "Tusk", "attribute": "strength", "aliases": ["Ymir", "туск", "таск", "тусик", "имир", "бивень"],
      "stats": {"strength": 23, "agility": 23, "intellect": 18, "strengthGain": 3.9, "agilityGain": 1.9, "intellectGain": 1.8, "health": 200, "mana": 75, "armor": 1, "damageMin": 29, "damageMax": 33, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 660, "mana": 291, "armor": 4.83, "damageMin": 52, "damageMax": 56}
    },
    {
      "id": "abyssal_underlord", "name": "Underlord", "attribute": "strength", "aliases": ["PitLord", "Azgalor", "ul", "андерлорд", "питлорд", "врогрош"],
      "stats": {"strength": 25, "agility": 12, "intellect": 18, "strengthGain": 3.2, "agilityGain": 1.6, "intellectGain": 2.3, "health": 200, "mana": 75, "armor": 3, "damageMin": 37, "damageMax": 43, "moveSpeed": 290, "attackRange": 200, "attackRate": 1.7},
      "level1": {"health": 700, "mana": 291, "armor": 5.0, "damageMin": 62, "damageMax": 68}
    },
    {
      "id": "undying", "name": "Undying", "attribute": "strength", "aliases": ["Dirge", "андаинг", "зомби"],
      "stats": {"strength": 22, "agility": 13, "intellect": 27, "strengthGain": 2.4, "agilityGain": 1.2, "intellectGain": 2.8, "health": 200, "mana": 75, "armor": 0, "damageMin": 33, "damageMax": 41, "moveSpeed": 295, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 399, "armor": 2.17, "damageMin": 55, "damageMax": 63}
    },
    {
      "id": "ursa", "name": "Ursa", "attribute": "agility", "aliases": ["Ulfsaar", "урса", "медведь", "ульфсаар", "мишка"],
      "stats": {"strength": 25, "agility": 18, "intellect": 16, "strengthGain": 2.4, "agilityGain": 2.8, "intellectGain": 1.5, "health": 200, "mana": 75, "armor": 1, "damageMin": 24, "damageMax": 28, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.7},
      "level1": {"health": 700, "mana": 267, "armor": 4.0, "damageMin": 42, "damageMax": 46}
    },
    {
      "id": "vengefulspirit", "name": "Vengeful Spirit", "attribute": "agility", "aliases": ["Vengeful", "Spirit", "vs", "Shendelzare", "венджфул спирит", "венга", "шенделезара"],
      "stats": {"strength": 21, "agility": 23, "intellect": 19, "strengthGain": 2.6, "agilityGain": 2.8, "intellectGain": 1.5, "health": 200, "mana": 75, "armor": 0, "damageMin": 28, "damageMax": 34, "moveSpeed": 300, "attackRange": 400, "attackRate": 1.5},
      "level1": {"health": 620, "mana": 303, "armor": 3.83, "damageMin": 51, "damageMax": 57}
    },
    {
      "id": "venomancer", "name": "Venomancer", "attribute": "universal", "aliases": ["Lesale", "веномансер", "веномант", "веник", "лисайл смертоносный", "банан"],
      "stats": {"strength": 19, "agility": 25, "intellect": 19, "strengthGain": 2.1, "agilityGain": 2.8, "intellectGain": 1.9, "health": 200, "mana": 75, "armor": 0, "damageMin": 18, "damageMax": 21, "moveSpeed": 280, "attackRange": 450, "attackRate": 1.7},
      "level1": {"health": 580, "mana": 303, "armor": 4.17, "damageMin": 46.35, "damageMax": 49.35}
    },
    {
      "id": "viper", "name": "Viper", "attribute": "agility", "aliases": ["Netherdrake", "вайпер"],
      "stats": {"strength": 21, "agility": 21, "intellect": 17, "strengthGain": 2.4, "agilityGain": 2.9, "intellectGain": 2, "health": 200, "mana": 75, "armor": -2, "damageMin": 27, "damageMax": 29, "moveSpeed": 275, "attackRange": 575, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 279, "armor": 1.5, "damageMin": 48, "damageMax": 50}
    },
    {
      "id": "void_spirit", "name": "Void Spirit", "attribute": "universal", "aliases": ["Void", "Spirit", "VS", "Inai", "войд спирит", "инай"],
      "stats": {"strength": 22, "agility": 22, "intellect": 24, "strengthGain": 2.6, "agilityGain": 2.2, "intellectGain": 3.1, "health": 200, "mana": 75, "armor": -1, "damageMin": 18, "damageMax": 22, "moveSpeed": 290, "attackRange": 200, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 363, "armor": 2.67, "damageMin": 48.6, "damageMax": 52.6}
    },
    {
      "id": "warlock", "name": "Warlock", "attribute": "intellect", "aliases": ["wl", "Demnok Lannik", "варлок", "демнок лэнник"],
      "stats": {"strength": 22, "agility": 10, "intellect": 25, "strengthGain": 2.4, "agilityGain": 1, "intellectGain": 3.1, "health": 200, "mana": 75, "armor": 1, "damageMin": 27, "damageMax": 37, "moveSpeed": 300, "attackRange": 600, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 375, "armor": 2.67, "damageMin": 52, "damageMax": 62}
    },
    {
      "id": "weaver", "name": "Weaver", "attribute": "agility", "aliases": ["nw", "Skitskurr", "вивер", "скитскурр", "жук"],
      "stats": {"strength": 16, "agility": 17, "intellect": 20, "strengthGain": 2.1, "agilityGain": 3.3, "intellectGain": 2, "health": 200, "mana": 75, "armor": 1, "damageMin": 37, "damageMax": 43, "moveSpeed": 275, "attackRange": 425, "attackRate": 1.8},
      "level1": {"health": 520, "mana": 315, "armor": 3.83, "damageMin": 54, "damageMax": 60}
    },
    {
      "id": "windrunner", "name": "Windranger", "attribute": "universal", "aliases": ["wr", "Lyralei", "виндрейнджер", "врка", "лиралей"],
      "stats": {"strength": 18, "agility": 20, "intellect": 18, "strengthGain": 2.6, "agilityGain": 2.1, "intellectGain": 3.2, "health": 200, "mana": 75, "armor": 0, "damageMin": 24, "damageMax": 36, "moveSpeed": 285, "attackRange": 600, "attackRate": 1.5},
      "level1": {"health": 560, "mana": 291, "armor": 3.33, "damageMin": 49.2, "damageMax": 61.2}
    },
    {
      "id": "winter_wyvern", "name": "Winter Wyvern", "attribute": "intellect", "aliases": ["Winter", "Wyvern", "ww", "Auroth", "винтер вайверн", "аурос", "виверна"],
      "stats": {"strength": 22, "agility": 16, "intellect": 26, "strengthGain": 2.5, "agilityGain": 1.7, "intellectGain": 3.6, "health": 200, "mana": 75, "armor": 1, "damageMin": 16, "damageMax": 23, "moveSpeed": 285, "attackRange": 450, "attackRate": 1.7},
      "level1": {"health": 640, "mana": 387, "armor": 3.67, "damageMin": 42, "damageMax": 49}
    },
    {
      "id": "witch_doctor", "name": "Witch Doctor", "attribute": "intellect", "aliases": ["Witch", "Doctor", "wd", "Zharvakko", "витч", "вич", "доктор", "вд", "жарвакко"],
      "stats": {"strength": 20, "agility": 13, "intellect": 22, "strengthGain": 2.1, "agilityGain": 1.4, "intellectGain": 3.1, "health": 200, "mana": 75, "armor": 0, "damageMin": 26, "damageMax": 36, "moveSpeed": 300, "attackRange": 550, "attackRate": 1.7},
      "level1": {"health": 600, "mana": 339, "armor": 2.17, "damageMin": 48, "damageMax": 58}
    },
    {
      "id": "skeleton_king", "name": "Wraith King", "attribute": "strength", "aliases": ["Wraith", "King", "sk", "snk", "wk", "skeleton", "one true king", "Ostarion", "врейс кинг", "вк", "скелет", "ск", "остарион", "король"],
      "stats": {"strength": 22, "agility": 16, "intellect": 16, "strengthGain": 2.8, "agilityGain": 1.5, "intellectGain": 1.4, "health": 200, "mana": 75, "armor": 0, "damageMin": 40, "damageMax": 42, "moveSpeed": 310, "attackRange": 150, "attackRate": 1.8},
      "level1": {"health": 640, "mana": 267, "armor": 2.67, "damageMin": 62, "damageMax": 64}
    },
    {
      "id": "zuus", "name": "Zeus", "attribute": "intellect", "aliases": ["Lord of Heaven", "зевс", "зюс"],
      "stats": {"strength": 21, "agility": 11, "intellect": 23, "strengthGain": 2.1, "agilityGain": 1.2, "intellectGain": 3.3, "health": 200, "mana": 75, "armor": 1, "damageMin": 29, "damageMax": 45, "moveSpeed": 305, "attackRange": 365, "attackRate": 1.7},
      "level1": {"health": 620, "mana": 351, "armor": 2.83, "damageMin": 52, "damageMax": 68}
    },
  ],
  "statNotes": [
    "В справочнике 121 герой из основного пула выбора. Для первого розыгрыша новичка игра может использовать сокращённый пул.",
    "Сила, ловкость и интеллект указаны на 1-м уровне. Прирост показывает прибавку атрибута за уровень.",
    "Базовые здоровье, мана, броня и диапазон урона взяты из параметров юнита до прибавок от атрибутов. Скорость перемещения, дальность и интервал атаки заданы для стандартного состояния героя.",
    "Предметы, формы, врождённые способности и «Пробуждение» могут изменить фактические значения в матче.",
    "Расчёт на 1-м уровне прибавляет 20 здоровья за силу, 12 маны за интеллект и 1 брони за 6 ловкости. Урон увеличивается на значение основного атрибута, у универсальных героев на 0,45 за очко любого атрибута.",
  ],
  "sources": [
    "DOTA IMBA, Workshop 3320645051 от 29.11.2026: scripts/npc/herolist.txt (герои, включённые в пул выбора).",
    "DOTA IMBA, Workshop 3320645051 от 29.11.2026: scripts/npc/npc_heroes_custom.txt (переопределения героев).",
    "Dota 2, сборка Steam 27026155, версия клиента 6998: scripts/npc/heroes/*.txt (базовые параметры) и локализация abilities_english.txt / abilities_russian.txt (имена).",
    "Valve: патч 7.42 (здоровье за силу) и 7.41e (урон универсальных героев). Здоровье, мана, броня и урон сверены на выборке с официальными карточками героев Dota 2.",
  ],
};
