// Data checked against the decrypted Workshop 3320645051 snapshot dated 29 November 2026.
window.IMBA_ARCHIVE_ITEMS = {
  "neutral": {
    "equipmentRewards": [
      {
        "id": "item_aghanims_shard",
        "name": "Aghanim’s Shard",
        "level": 2,
        "description": "Может появиться в сундуках экипировки до старта и на 10:00, а также в сундуке за Рошана, если в нём есть предметы II уровня."
      }
    ],
    "summary": "Нейтральные предметы можно выбрать из сундуков, которые выдаются до старта и во время матча.",
    "rules": [
      {
        "title": "Когда выдают сундуки",
        "text": "Через 3,5 секунды подготовки стартовый сундук получают игроки с героем, кроме ботов. Следующие сундуки выдаются на 10:00, 15:00 и 20:00 игрокам, у которых был выбран герой при запуске таймеров."
      },
      {
        "title": "Сундук за Рошана",
        "text": "За первое убийство Рошана сундук получают все игроки с героем. После следующих убийств один сундук падает на землю. Его уровень зависит от этапа Пробуждения."
      },
      {
        "title": "Как формируется выбор",
        "text": "В каждом сундуке 12 предметов. Восемь из них нижнего уровня, три среднего и один верхнего. В подборку входят обычные и нейтральные предметы."
      },
      {
        "title": "Как выбрать предмет",
        "text": "Сначала сундук показывает три предмета. Каждый реролл открывает ещё три. Можно забрать один из всех уже открытых предметов. Он займёт один из шести слотов экипировки; если герой мёртв, эффект добавляется после ожидаемого возрождения."
      },
      {
        "title": "Цена рероллов",
        "text": "Первое открытие бесплатное. Три реролла стоят 1, 9 и 19 M-монет по порядку. Игра показывает цену с учётом бесплатных попыток и режима матча."
      },
      {
        "title": "Веса при открытии",
        "text": "Вес одного кандидата нижнего, среднего и верхнего уровня при первом открытии составляет 98/8, 19/3 и 0,1. При первом реролле это 70/8, 15/3 и 10. При втором и третьем это 60/8, 38/3 и 2. Каждый из трёх вариантов выбирается из ещё не открытых, поэтому знаменатель меняется после каждого выпадения."
      },
      {
        "title": "Цена зачарования",
        "text": "Для предметов с зачарованием первый бросок выполняется автоматически при выборе. Цена ручного усиления зависит от режима и бесплатных попыток; предел множителя — ×3."
      },
      {
        "title": "Предел и округление зачарования",
        "text": "Множитель выбирается с шагом 0,01 и растёт минимум на 0,10 за попытку до предела ×3. С седьмого броска, включая начальный, используются веса шестого броска. Интерфейс показывает значения эффектов с точностью до трёх знаков после запятой."
      }
    ],
    "tiers": [
      {
        "title": "Уровень 1",
        "time": "До 0:00 · стартовый сундук",
        "poolSize": 27,
        "items": [
          {
            "name": "Null Talisman",
            "id": "item_null_talisman"
          },
          {
            "name": "Wraith Band",
            "id": "item_wraith_band"
          },
          {
            "name": "Bracer",
            "id": "item_bracer"
          },
          {
            "name": "Buckler",
            "id": "item_buckler"
          },
          {
            "name": "Ring of Basilius",
            "id": "item_ring_of_basilius"
          },
          {
            "name": "Headdress",
            "id": "item_headdress"
          },
          {
            "name": "Belt of Strength",
            "id": "item_belt_of_strength"
          },
          {
            "name": "Band of Elvenskin",
            "id": "item_boots_of_elves"
          },
          {
            "name": "Robe of the Magi",
            "id": "item_robe"
          },
          {
            "name": "Blight Stone",
            "id": "item_blight_stone"
          },
          {
            "name": "Gloves of Haste",
            "id": "item_gloves"
          },
          {
            "name": "Chainmail",
            "id": "item_chainmail"
          },
          {
            "name": "Energy Booster",
            "id": "item_energy_booster"
          },
          {
            "name": "Crown",
            "id": "item_crown"
          },
          {
            "name": "Ring of Health",
            "id": "item_ring_of_health"
          },
          {
            "name": "Void Stone",
            "id": "item_void_stone"
          },
          {
            "name": "Cloak",
            "id": "item_cloak"
          },
          {
            "name": "Occult Bracelet",
            "id": "item_occult_bracelet_im"
          },
          {
            "name": "Spark of Courage",
            "id": "item_spark_of_courage_im"
          },
          {
            "name": "Broom Handle",
            "id": "item_broom_handle_im"
          },
          {
            "name": "Poor Man's Shield",
            "id": "item_poor_mans_shield_im"
          },
          {
            "name": "Safety Bubble",
            "id": "item_safety_bubble_im"
          },
          {
            "name": "Duelist Gloves",
            "id": "item_duelist_gloves_im"
          },
          {
            "name": "Arcane Ring",
            "id": "item_arcane_ring_im"
          },
          {
            "name": "Fairy's Trinket",
            "id": "item_mysterious_hat_im"
          },
          {
            "name": "Seeds of Serenity",
            "id": "item_seeds_of_serenity_im"
          },
          {
            "name": "Faded Broach",
            "id": "item_faded_broach_im"
          }
        ]
      },
      {
        "title": "Уровень 2",
        "time": "До 0:00 · стартовый сундук",
        "poolSize": 33,
        "items": [
          {
            "name": "Orb of Corrosion",
            "id": "item_orb_of_corrosion"
          },
          {
            "name": "Falcon Blade",
            "id": "item_falcon_blade"
          },
          {
            "name": "Helm of Iron Will",
            "id": "item_helm_of_iron_will"
          },
          {
            "name": "Broadsword",
            "id": "item_broadsword"
          },
          {
            "name": "Blitz Knuckles",
            "id": "item_blitz_knuckles"
          },
          {
            "name": "Javelin",
            "id": "item_javelin"
          },
          {
            "name": "Claymore",
            "id": "item_claymore"
          },
          {
            "name": "Mithril Hammer",
            "id": "item_mithril_hammer"
          },
          {
            "name": "Morbid Mask",
            "id": "item_lifesteal"
          },
          {
            "name": "Ogre Axe",
            "id": "item_ogre_axe"
          },
          {
            "name": "Blade of Alacrity",
            "id": "item_blade_of_alacrity"
          },
          {
            "name": "Staff of Wizardry",
            "id": "item_staff_of_wizardry"
          },
          {
            "name": "Diadem",
            "id": "item_diadem"
          },
          {
            "name": "Point Booster",
            "id": "item_point_booster"
          },
          {
            "name": "Vitality Booster",
            "id": "item_vitality_booster"
          },
          {
            "name": "Cornucopia",
            "id": "item_cornucopia"
          },
          {
            "name": "Oblivion Staff",
            "id": "item_oblivion_staff"
          },
          {
            "name": "Tranquil Boots",
            "id": "item_tranquil_boots"
          },
          {
            "name": "Drum of Endurance",
            "id": "item_ancient_janggo"
          },
          {
            "name": "Ring of Aquila",
            "id": "item_ring_of_aquila_im"
          },
          {
            "name": "Dragon Scale",
            "id": "item_dragon_scale_im"
          },
          {
            "name": "Pupil's Gift",
            "id": "item_pupils_gift_im"
          },
          {
            "name": "Grove Bow",
            "id": "item_grove_bow_im"
          },
          {
            "name": "Orb of Destruction",
            "id": "item_orb_of_destruction_im"
          },
          {
            "name": "Specialist's Array",
            "id": "item_specialists_array_im"
          },
          {
            "name": "Eye of the Vizier",
            "id": "item_eye_of_the_vizier_im"
          },
          {
            "name": "Gossamer Cape",
            "id": "item_gossamer_cape_im"
          },
          {
            "name": "Vampire Fangs",
            "id": "item_vampire_fangs_im"
          },
          {
            "name": "Essence Ring",
            "id": "item_essence_ring_im"
          },
          {
            "name": "Iron Talon",
            "id": "item_iron_talon_im"
          },
          {
            "name": "Searing Signet",
            "id": "item_searing_signet_im"
          },
          {
            "name": "Burn Through",
            "id": "item_misericorde_im"
          }
        ]
      },
      {
        "title": "Уровень 3",
        "time": "До 0:00 · стартовый сундук",
        "poolSize": 41,
        "items": [
          {
            "name": "Platemail",
            "id": "item_platemail"
          },
          {
            "name": "Talisman of Evasion",
            "id": "item_talisman_of_evasion"
          },
          {
            "name": "Tiara of Selemene",
            "id": "item_tiara_of_selemene"
          },
          {
            "name": "Ring of Tarrasque",
            "id": "item_ring_of_tarrasque"
          },
          {
            "name": "Hyperstone",
            "id": "item_hyperstone"
          },
          {
            "name": "Ultimate Orb",
            "id": "item_ultimate_orb"
          },
          {
            "name": "Demon Edge",
            "id": "item_demon_edge"
          },
          {
            "name": "Mystic Staff",
            "id": "item_mystic_staff"
          },
          {
            "name": "Reaver",
            "id": "item_reaver"
          },
          {
            "name": "Eaglesong",
            "id": "item_eagle"
          },
          {
            "name": "Witch Blade",
            "id": "item_witch_blade"
          },
          {
            "name": "Aether Lens",
            "id": "item_aether_lens"
          },
          {
            "name": "Crystalys",
            "id": "item_lesser_crit"
          },
          {
            "name": "Skull Basher",
            "id": "item_basher"
          },
          {
            "name": "Vladmir's Offering",
            "id": "item_vladmir"
          },
          {
            "name": "Vanguard",
            "id": "item_vanguard"
          },
          {
            "name": "Soul Booster",
            "id": "item_soul_booster"
          },
          {
            "name": "Dragon Lance",
            "id": "item_dragon_lance"
          },
          {
            "name": "Sange",
            "id": "item_sange"
          },
          {
            "name": "Yasha",
            "id": "item_yasha"
          },
          {
            "name": "Kaya",
            "id": "item_kaya"
          },
          {
            "name": "Echo Sabre",
            "id": "item_echo_sabre"
          },
          {
            "name": "Maelstrom",
            "id": "item_maelstrom"
          },
          {
            "name": "Diffusal Blade",
            "id": "item_diffusal_blade"
          },
          {
            "name": "Mage Slayer",
            "id": "item_mage_slayer"
          },
          {
            "name": "Phylactery",
            "id": "item_phylactery"
          },
          {
            "name": "Pipe of Insight",
            "id": "item_pipe"
          },
          {
            "name": "Boots of Bearing",
            "id": "item_boots_of_bearing"
          },
          {
            "name": "Serrated Shiv",
            "id": "item_serrated_shiv_im"
          },
          {
            "name": "Nemesis Curse",
            "id": "item_nemesis_curse_im"
          },
          {
            "name": "Gunpowder Gauntlet",
            "id": "item_gunpowder_gauntlets_im"
          },
          {
            "name": "Quickening Charm",
            "id": "item_quickening_charm_im"
          },
          {
            "name": "Defiant Shell",
            "id": "item_defiant_shell_im"
          },
          {
            "name": "Paladin Sword",
            "id": "item_paladin_sword_im"
          },
          {
            "name": "Vindicator's Axe",
            "id": "item_vindicators_axe_im"
          },
          {
            "name": "Dandelion Amulet",
            "id": "item_dandelion_amulet_im"
          },
          {
            "name": "Titan Sliver",
            "id": "item_titan_sliver_im"
          },
          {
            "name": "Elven Tunic",
            "id": "item_elven_tunic_im"
          },
          {
            "name": "Cloak of Flames",
            "id": "item_cloak_of_flames_im"
          },
          {
            "name": "Ceremonial Robe",
            "id": "item_ceremonial_robe_im"
          },
          {
            "name": "Psychic Headband",
            "id": "item_psychic_headband_im"
          }
        ]
      },
      {
        "title": "Уровень 4",
        "time": "С 10:00 · сундук первого Пробуждения",
        "poolSize": 24,
        "items": [
          {
            "name": "Boots of Travel",
            "id": "item_travel_boots"
          },
          {
            "name": "Sacred Relic",
            "id": "item_relic"
          },
          {
            "name": "Moon Shard",
            "id": "item_moon_shard"
          },
          {
            "name": "Aghanim’s Scepter",
            "id": "item_ultimate_scepter"
          },
          {
            "name": "Desolator",
            "id": "item_desolator"
          },
          {
            "name": "Battle Fury",
            "id": "item_bfury"
          },
          {
            "name": "Radiance",
            "id": "item_radiance"
          },
          {
            "name": "Crimson Guard",
            "id": "item_crimson_guard"
          },
          {
            "name": "Linken’s Sphere",
            "id": "item_sphere"
          },
          {
            "name": "Eternal Shroud",
            "id": "item_eternal_shroud"
          },
          {
            "name": "Kaya and Sange",
            "id": "item_kaya_and_sange"
          },
          {
            "name": "Sange and Yasha",
            "id": "item_sange_and_yasha"
          },
          {
            "name": "Yasha and Kaya",
            "id": "item_yasha_and_kaya"
          },
          {
            "name": "Timeless Relic",
            "id": "item_timeless_relic_im"
          },
          {
            "name": "Spell Prism",
            "id": "item_spell_prism_im"
          },
          {
            "name": "Ascetic's Cap",
            "id": "item_ascetic_cap_im"
          },
          {
            "name": "Mind Breaker",
            "id": "item_mind_breaker_im"
          },
          {
            "name": "Penta-Edged Sword",
            "id": "item_penta_edged_sword_im"
          },
          {
            "name": "The Leveller",
            "id": "item_the_leveller_im"
          },
          {
            "name": "Enchanted Quiver",
            "id": "item_enchanted_quiver_im"
          },
          {
            "name": "Stormcrafter",
            "id": "item_stormcrafter_im"
          },
          {
            "name": "Aviana's Feather",
            "id": "item_avianas_feather_im"
          },
          {
            "name": "Magnifying Monocle",
            "id": "item_magnifying_monocle_im"
          },
          {
            "name": "DeZun Bloodrite",
            "id": "item_dezun_bloodrite_im",
            "description": "Входит в таблицу наград. В комментарии к записи отмечено ограничение движка."
          }
        ]
      },
      {
        "title": "Уровень 5",
        "time": "С 15:00 · сундук второго Пробуждения",
        "poolSize": 30,
        "items": [
          {
            "name": "Octarine Core",
            "id": "item_octarine_core"
          },
          {
            "name": "Monkey King Bar",
            "id": "item_monkey_king_bar"
          },
          {
            "name": "Butterfly",
            "id": "item_butterfly"
          },
          {
            "name": "Daedalus",
            "id": "item_greater_crit"
          },
          {
            "name": "Angel’s Demise",
            "id": "item_angels_demise"
          },
          {
            "name": "Devastator",
            "id": "item_devastator"
          },
          {
            "name": "Shiva’s Guard",
            "id": "item_shivas_guard"
          },
          {
            "name": "Heart of Tarrasque",
            "id": "item_heart"
          },
          {
            "name": "Assault Cuirass",
            "id": "item_assault"
          },
          {
            "name": "Eye of Skadi",
            "id": "item_skadi"
          },
          {
            "name": "Mjollnir",
            "id": "item_mjollnir"
          },
          {
            "name": "Abyssal Blade",
            "id": "item_abyssal_blade"
          },
          {
            "name": "Satanic",
            "id": "item_satanic"
          },
          {
            "name": "Apex",
            "id": "item_apex_im"
          },
          {
            "name": "Giant's Ring",
            "id": "item_giants_ring_im"
          },
          {
            "name": "Ballista",
            "id": "item_ballista_im"
          },
          {
            "name": "Stygian Desolator",
            "id": "item_desolator_2_im"
          },
          {
            "name": "Pirate Hat",
            "id": "item_pirate_hat_im"
          },
          {
            "name": "Magic Lamp",
            "id": "item_panic_button_im"
          },
          {
            "name": "Mirror Shield",
            "id": "item_mirror_shield_im"
          },
          {
            "name": "Force Boots",
            "id": "item_force_boots_im"
          },
          {
            "name": "Seer Stone",
            "id": "item_seer_stone_im"
          },
          {
            "name": "Divine Regalia",
            "id": "item_divine_regalia_im"
          },
          {
            "name": "Minotaur Horn",
            "id": "item_minotaur_horn_im"
          },
          {
            "name": "Spider Legs",
            "id": "item_spider_legs_im"
          },
          {
            "name": "Trident",
            "id": "item_trident_im"
          },
          {
            "name": "Fallen Sky",
            "id": "item_fallen_sky_im"
          },
          {
            "name": "Demonicon",
            "id": "item_demonicon_im"
          },
          {
            "name": "Harmonizer",
            "id": "item_harmonizer_im"
          },
          {
            "name": "Heavy Blade",
            "id": "item_heavy_blade_im"
          }
        ]
      }
    ],
    "notes": [
      "Пулы содержат обычные и нейтральные предметы. Время указывает первый плановый сундук, в котором соответствующий уровень может появиться.",
      "На 20:00 в старшем слоте сундука истинного зрения стоит Gem of True Sight вместо обычного пула уровня 5.",
      "Веса открытия относятся к позиции в сундуке. Конкретный предмет для позиции заранее выбирается равномерно из ещё не взятых предметов её уровня.",
      "В правилах снимка стандартный дроп нейтральных предметов с крипов отключён."
    ],
    "eventPools": [
      {
        "id": "death",
        "title": "После смерти",
        "description": "Начиная с 15:00 первая смерть без реинкарнации даёт герою один сундук с предметами III–V уровней.",
        "levels": [
          3,
          4,
          5
        ]
      },
      {
        "id": "roshan",
        "title": "За Рошана",
        "description": "За первого Рошана сундук получают игроки обеих команд с выбранным героем. После следующих убийств падает одна коробка. Уровень награды определяется в момент подбора.",
        "stages": [
          {
            "title": "До 10:00",
            "levels": [
              1,
              2,
              3
            ]
          },
          {
            "title": "10:00–14:59",
            "levels": [
              2,
              3,
              4
            ]
          },
          {
            "title": "С 15:00",
            "levels": [
              3,
              4,
              5
            ]
          }
        ]
      }
    ],
    "waves": [
      {
        "title": "До старта",
        "levels": [
          1,
          2,
          3
        ],
        "description": "В стартовом сундуке могут появиться предметы уровней с 1-го по 3-й."
      },
      {
        "title": "10:00",
        "levels": [
          2,
          3,
          4
        ],
        "description": "В сундуке первого Пробуждения появляются предметы 2–4-го уровней."
      },
      {
        "title": "15:00",
        "levels": [
          3,
          4,
          5
        ],
        "description": "В сундуке второго Пробуждения появляются предметы 3–5-го уровней."
      },
      {
        "title": "20:00",
        "levels": [
          3,
          4
        ],
        "description": "В сундуке истинного зрения выпадают предметы 3–4-го уровней. В позиции 5-го уровня всегда находится Gem of True Sight.",
        "fixedItems": [{ "id": "item_gem", "name": "Gem of True Sight" }]
      }
    ],
    "versionNote": "Пулы и расписание подтверждены статически по снимку от 29 ноября 2026 года; проверка в игре не проводилась.",
    "current": {
      "summary": "Сундуки дают обычные и нейтральные предметы для шести отдельных слотов экипировки.",
      "rules": [
        {
          "title": "Как выбрать",
          "text": "Первое открытие бесплатно и показывает три предмета. Можно выбрать один из всех уже открытых вариантов; всего доступно до трёх рероллов."
        },
        {
          "title": "Рероллы",
          "text": "Каждый реролл открывает ещё три предмета. Базовые цены трёх рероллов — 1, 9 и 19 M-монет; фактическая цена зависит от режима и бесплатных попыток."
        },
        {
          "title": "Зачарование",
          "text": "Для предметов с зачарованием первый бросок выполняется автоматически. Ручное усиление зависит от режима и бесплатных попыток; предел множителя — ×3."
        }
      ],
      "items": [
        {
          "id": "item_apex_im",
          "name": "Apex"
        },
        {
          "id": "item_arcane_ring_im",
          "name": "Arcane Ring"
        },
        {
          "id": "item_ascetic_cap_im",
          "name": "Ascetic's Cap"
        },
        {
          "id": "item_avianas_feather_im",
          "name": "Aviana's Feather"
        },
        {
          "id": "item_ballista_im",
          "name": "Ballista"
        },
        {
          "id": "item_broom_handle_im",
          "name": "Broom Handle"
        },
        {
          "id": "item_misericorde_im",
          "name": "Burn Through"
        },
        {
          "id": "item_ceremonial_robe_im",
          "name": "Ceremonial Robe"
        },
        {
          "id": "item_cloak_of_flames_im",
          "name": "Cloak of Flames"
        },
        {
          "id": "item_dandelion_amulet_im",
          "name": "Dandelion Amulet"
        },
        {
          "id": "item_defiant_shell_im",
          "name": "Defiant Shell"
        },
        {
          "id": "item_demonicon_im",
          "name": "Demonicon"
        },
        {
          "id": "item_dezun_bloodrite_im",
          "name": "DeZun Bloodrite"
        },
        {
          "id": "item_divine_regalia_im",
          "name": "Divine Regalia"
        },
        {
          "id": "item_dragon_scale_im",
          "name": "Dragon Scale"
        },
        {
          "id": "item_duelist_gloves_im",
          "name": "Duelist Gloves"
        },
        {
          "id": "item_elven_tunic_im",
          "name": "Elven Tunic"
        },
        {
          "id": "item_enchanted_quiver_im",
          "name": "Enchanted Quiver"
        },
        {
          "id": "item_essence_ring_im",
          "name": "Essence Ring"
        },
        {
          "id": "item_eye_of_the_vizier_im",
          "name": "Eye of the Vizier"
        },
        {
          "id": "item_faded_broach_im",
          "name": "Faded Broach"
        },
        {
          "id": "item_mysterious_hat_im",
          "name": "Fairy's Trinket"
        },
        {
          "id": "item_fallen_sky_im",
          "name": "Fallen Sky"
        },
        {
          "id": "item_force_boots_im",
          "name": "Force Boots"
        },
        {
          "id": "item_giants_ring_im",
          "name": "Giant's Ring"
        },
        {
          "id": "item_gossamer_cape_im",
          "name": "Gossamer Cape"
        },
        {
          "id": "item_grove_bow_im",
          "name": "Grove Bow"
        },
        {
          "id": "item_gunpowder_gauntlets_im",
          "name": "Gunpowder Gauntlet"
        },
        {
          "id": "item_harmonizer_im",
          "name": "Harmonizer"
        },
        {
          "id": "item_heavy_blade_im",
          "name": "Heavy Blade"
        },
        {
          "id": "item_iron_talon_im",
          "name": "Iron Talon"
        },
        {
          "id": "item_panic_button_im",
          "name": "Magic Lamp"
        },
        {
          "id": "item_magnifying_monocle_im",
          "name": "Magnifying Monocle"
        },
        {
          "id": "item_mind_breaker_im",
          "name": "Mind Breaker"
        },
        {
          "id": "item_minotaur_horn_im",
          "name": "Minotaur Horn"
        },
        {
          "id": "item_mirror_shield_im",
          "name": "Mirror Shield"
        },
        {
          "id": "item_nemesis_curse_im",
          "name": "Nemesis Curse"
        },
        {
          "id": "item_occult_bracelet_im",
          "name": "Occult Bracelet"
        },
        {
          "id": "item_orb_of_destruction_im",
          "name": "Orb of Destruction"
        },
        {
          "id": "item_paladin_sword_im",
          "name": "Paladin Sword"
        },
        {
          "id": "item_penta_edged_sword_im",
          "name": "Penta-Edged Sword"
        },
        {
          "id": "item_pirate_hat_im",
          "name": "Pirate Hat"
        },
        {
          "id": "item_poor_mans_shield_im",
          "name": "Poor Man's Shield"
        },
        {
          "id": "item_psychic_headband_im",
          "name": "Psychic Headband"
        },
        {
          "id": "item_pupils_gift_im",
          "name": "Pupil's Gift"
        },
        {
          "id": "item_quickening_charm_im",
          "name": "Quickening Charm"
        },
        {
          "id": "item_ring_of_aquila_im",
          "name": "Ring of Aquila"
        },
        {
          "id": "item_safety_bubble_im",
          "name": "Safety Bubble"
        },
        {
          "id": "item_searing_signet_im",
          "name": "Searing Signet"
        },
        {
          "id": "item_seeds_of_serenity_im",
          "name": "Seeds of Serenity"
        },
        {
          "id": "item_seer_stone_im",
          "name": "Seer Stone"
        },
        {
          "id": "item_serrated_shiv_im",
          "name": "Serrated Shiv"
        },
        {
          "id": "item_spark_of_courage_im",
          "name": "Spark of Courage"
        },
        {
          "id": "item_specialists_array_im",
          "name": "Specialist's Array"
        },
        {
          "id": "item_spell_prism_im",
          "name": "Spell Prism"
        },
        {
          "id": "item_spider_legs_im",
          "name": "Spider Legs"
        },
        {
          "id": "item_stormcrafter_im",
          "name": "Stormcrafter"
        },
        {
          "id": "item_desolator_2_im",
          "name": "Stygian Desolator"
        },
        {
          "id": "item_the_leveller_im",
          "name": "The Leveller"
        },
        {
          "id": "item_timeless_relic_im",
          "name": "Timeless Relic"
        },
        {
          "id": "item_titan_sliver_im",
          "name": "Titan Sliver"
        },
        {
          "id": "item_trident_im",
          "name": "Trident"
        },
        {
          "id": "item_vampire_fangs_im",
          "name": "Vampire Fangs"
        },
        {
          "id": "item_vindicators_axe_im",
          "name": "Vindicator's Axe"
        }
      ],
      "source": [
        "roulette.vjs_c",
        "enchant.vjs_c",
        "scripts/npc/npc_items_custom.txt"
      ]
    }
  },
  "chest": {
    "summary": "Подарочная коробка даёт один случайный предмет в обычный инвентарь.",
    "rules": [
      {
        "title": "Когда появляется коробка",
        "text": "Коробку выдают через 3,5 секунды после начала подготовки к матчу вместе со стартовым сундуком экипировки."
      },
      {
        "title": "Пул по правилам предыдущей сборки",
        "text": "В списке 46 предметов стоимостью от 1 600 до 3 000 золота."
      },
      {
        "title": "Шанс каждого предмета",
        "text": "Расчётный шанс каждого из 46 предметов одинаковый. Это примерно 2,17%, или 1 из 46."
      },
      {
        "title": "Исключение для Alchemist",
        "text": "Alchemist всегда получает Aghanim’s Scepter."
      }
    ],
    "items": [
      {
        "name": "Aeon Disk",
        "id": "item_aeon_disk",
        "cost": 3000,
        "description": "3 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Dagon",
        "id": "item_dagon",
        "cost": 3000,
        "description": "3 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Soul Booster",
        "id": "item_soul_booster",
        "cost": 3000,
        "description": "3 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Maelstrom",
        "id": "item_maelstrom",
        "cost": 2950,
        "description": "2 950 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Skull Basher",
        "id": "item_basher",
        "cost": 2875,
        "description": "2 875 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Eaglesong",
        "id": "item_eagle",
        "cost": 2800,
        "description": "2 800 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Mystic Staff",
        "id": "item_mystic_staff",
        "cost": 2800,
        "description": "2 800 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Reaver",
        "id": "item_reaver",
        "cost": 2800,
        "description": "2 800 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Ultimate Orb",
        "id": "item_ultimate_orb",
        "cost": 2800,
        "description": "2 800 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Witch Blade",
        "id": "item_witch_blade",
        "cost": 2775,
        "description": "2 775 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Meteor Hammer",
        "id": "item_meteor_hammer",
        "cost": 2750,
        "description": "2 750 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Spirit Vessel",
        "id": "item_spirit_vessel",
        "cost": 2725,
        "description": "2 725 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Echo Sabre",
        "id": "item_echo_sabre",
        "cost": 2700,
        "description": "2 700 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Eul's Scepter of Divinity",
        "id": "item_cyclone",
        "cost": 2600,
        "description": "2 600 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Phylactery",
        "id": "item_phylactery",
        "cost": 2600,
        "description": "2 600 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Solar Crest",
        "id": "item_solar_crest",
        "cost": 2575,
        "description": "2 575 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Helm of the Dominator",
        "id": "item_helm_of_the_dominator",
        "cost": 2550,
        "description": "2 550 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Armlet of Mordiggian",
        "id": "item_armlet",
        "cost": 2500,
        "description": "2 500 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Boots of Travel",
        "id": "item_travel_boots",
        "cost": 2500,
        "description": "2 500 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Diffusal Blade",
        "id": "item_diffusal_blade",
        "cost": 2500,
        "description": "2 500 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Heaven's Halberd",
        "id": "item_heavens_halberd",
        "cost": 2400,
        "description": "2 400 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Blade Mail",
        "id": "item_blade_mail",
        "cost": 2350,
        "description": "2 350 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Blink Dagger",
        "id": "item_blink",
        "cost": 2250,
        "description": "2 250 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Holy Locket",
        "id": "item_holy_locket",
        "cost": 2250,
        "description": "2 250 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Rod of Atos",
        "id": "item_rod_of_atos",
        "cost": 2250,
        "description": "2 250 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Demon Edge",
        "id": "item_demon_edge",
        "cost": 2200,
        "description": "2 200 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Force Staff",
        "id": "item_force_staff",
        "cost": 2200,
        "description": "2 200 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Hand of Midas",
        "id": "item_hand_of_midas",
        "cost": 2200,
        "description": "2 200 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Vladmir's Offering",
        "id": "item_vladmir",
        "cost": 2200,
        "description": "2 200 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Glimmer Cape",
        "id": "item_glimmer_cape",
        "cost": 2150,
        "description": "2 150 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Aether Lens",
        "id": "item_aether_lens",
        "cost": 2100,
        "description": "2 100 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Crystalys",
        "id": "item_lesser_crit",
        "cost": 2000,
        "description": "2 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Dragon Lance",
        "id": "item_dragon_lance",
        "cost": 2000,
        "description": "2 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Hyperstone",
        "id": "item_hyperstone",
        "cost": 2000,
        "description": "2 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Kaya",
        "id": "item_kaya",
        "cost": 2000,
        "description": "2 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Sange",
        "id": "item_sange",
        "cost": 2000,
        "description": "2 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Yasha",
        "id": "item_yasha",
        "cost": 2000,
        "description": "2 000 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Mask of Madness",
        "id": "item_mask_of_madness",
        "cost": 1800,
        "description": "1 800 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Mekansm",
        "id": "item_mekansm",
        "cost": 1775,
        "description": "1 775 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Ring of Tarrasque",
        "id": "item_ring_of_tarrasque",
        "cost": 1700,
        "description": "1 700 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Tiara of Selemene",
        "id": "item_tiara_of_selemene",
        "cost": 1700,
        "description": "1 700 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Vanguard",
        "id": "item_vanguard",
        "cost": 1700,
        "description": "1 700 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Veil of Discord",
        "id": "item_veil_of_discord",
        "cost": 1700,
        "description": "1 700 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Drum of Endurance",
        "id": "item_ancient_janggo",
        "cost": 1625,
        "description": "1 625 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Oblivion Staff",
        "id": "item_oblivion_staff",
        "cost": 1625,
        "description": "1 625 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      },
      {
        "name": "Mithril Hammer",
        "id": "item_mithril_hammer",
        "cost": 1600,
        "description": "1 600 золота по ценам локальной сборки.",
        "calculatedChance": "1/46 (≈ 2,17%)"
      }
    ],
    "candidateIds": [
      "item_tpscroll",
      "item_clarity",
      "item_faerie_fire",
      "item_smoke_of_deceit",
      "item_ward_observer",
      "item_ward_sentry",
      "item_enchanted_mango",
      "item_flask",
      "item_tango",
      "item_blood_grenade",
      "item_dust",
      "item_bottle",
      "item_branches",
      "item_gauntlets",
      "item_slippers",
      "item_mantle",
      "item_circlet",
      "item_belt_of_strength",
      "item_boots_of_elves",
      "item_robe",
      "item_crown",
      "item_ogre_axe",
      "item_blade_of_alacrity",
      "item_staff_of_wizardry",
      "item_diadem",
      "item_quelling_blade",
      "item_ring_of_protection",
      "item_infused_raindrop",
      "item_orb_of_venom",
      "item_blight_stone",
      "item_blades_of_attack",
      "item_gloves",
      "item_chainmail",
      "item_quarterstaff",
      "item_helm_of_iron_will",
      "item_broadsword",
      "item_blitz_knuckles",
      "item_javelin",
      "item_claymore",
      "item_mithril_hammer",
      "item_ring_of_regen",
      "item_sobi_mask",
      "item_magic_stick",
      "item_fluffy_hat",
      "item_wind_lace",
      "item_cloak",
      "item_boots",
      "item_gem",
      "item_lifesteal",
      "item_voodoo_mask",
      "item_shadow_amulet",
      "item_ghost",
      "item_blink",
      "item_ring_of_health",
      "item_void_stone",
      "item_magic_wand",
      "item_null_talisman",
      "item_wraith_band",
      "item_bracer",
      "item_soul_ring",
      "item_orb_of_corrosion",
      "item_falcon_blade",
      "item_power_treads",
      "item_phase_boots",
      "item_oblivion_staff",
      "item_pers",
      "item_mask_of_madness",
      "item_hand_of_midas",
      "item_helm_of_the_dominator",
      "item_travel_boots",
      "item_moon_shard",
      "item_buckler",
      "item_ring_of_basilius",
      "item_headdress",
      "item_urn_of_shadows",
      "item_tranquil_boots",
      "item_pavise",
      "item_arcane_boots",
      "item_ancient_janggo",
      "item_mekansm",
      "item_holy_locket",
      "item_vladmir",
      "item_spirit_vessel",
      "item_pipe",
      "item_guardian_greaves",
      "item_boots_of_bearing",
      "item_devastator",
      "item_veil_of_discord",
      "item_glimmer_cape",
      "item_force_staff",
      "item_aether_lens",
      "item_witch_blade",
      "item_cyclone",
      "item_rod_of_atos",
      "item_dagon",
      "item_orchid",
      "item_solar_crest",
      "item_ultimate_scepter",
      "item_refresher",
      "item_octarine_core",
      "item_sheepstick",
      "item_gungir",
      "item_wind_waker",
      "item_hood_of_defiance",
      "item_vanguard",
      "item_blade_mail",
      "item_aeon_disk",
      "item_soul_booster",
      "item_crimson_guard",
      "item_lotus_orb",
      "item_black_king_bar",
      "item_hurricane_pike",
      "item_manta",
      "item_sphere",
      "item_shivas_guard",
      "item_heart",
      "item_assault",
      "item_bloodstone",
      "item_helm_of_the_overlord",
      "item_eternal_shroud",
      "item_lesser_crit",
      "item_meteor_hammer",
      "item_armlet",
      "item_basher",
      "item_invis_sword",
      "item_desolator",
      "item_bfury",
      "item_ethereal_blade",
      "item_nullifier",
      "item_monkey_king_bar",
      "item_butterfly",
      "item_radiance",
      "item_greater_crit",
      "item_silver_edge",
      "item_rapier",
      "item_bloodthorn",
      "item_abyssal_blade",
      "item_revenants_brooch",
      "item_disperser",
      "item_aetherial_halo",
      "item_caster_rapier",
      "item_angels_demise",
      "item_dragon_lance",
      "item_sange",
      "item_yasha",
      "item_kaya",
      "item_echo_sabre",
      "item_maelstrom",
      "item_diffusal_blade",
      "item_mage_slayer",
      "item_phylactery",
      "item_heavens_halberd",
      "item_kaya_and_sange",
      "item_sange_and_yasha",
      "item_yasha_and_kaya",
      "item_satanic",
      "item_skadi",
      "item_mjollnir",
      "item_overwhelming_blink",
      "item_swift_blink",
      "item_arcane_blink",
      "item_harpoon",
      "item_ring_of_tarrasque",
      "item_tiara_of_selemene",
      "item_cornucopia",
      "item_energy_booster",
      "item_vitality_booster",
      "item_point_booster",
      "item_talisman_of_evasion",
      "item_platemail",
      "item_hyperstone",
      "item_ultimate_orb",
      "item_demon_edge",
      "item_mystic_staff",
      "item_reaver",
      "item_eagle",
      "item_relic"
    ],
    "notes": [
      "Подсказка пишет 1 400–3 000 золота. Код item_cost.lua фильтрует по диапазону 1 600–3 000.",
      "Пул сверён с Dota 2, версия клиента 6998, Steam build 27026155. Цены базовых предметов зависят от сборки, поэтому в другой версии состав подарка может измениться.",
      "В локальном клиенте отсутствуют определения item_aetherial_halo. Код пропускает такие позиции, если движок не создаёт предмет.",
      "В расшифрованном снимке от 29 ноября item_present.lua выбирает случайную позицию из сформированного списка равномерно; Alchemist получает Aghanim’s Scepter.",
      "В item_cost.lua проверяются позиции магазина. При выпадении предмета стоимостью от 2 600 золота для героя, отличного от Alchemist, item_present.lua отправляет сообщение в чат."
    ],
    "exception": {
      "name": "Aghanim’s Scepter",
      "id": "item_ultimate_scepter",
      "chance": "100% для Alchemist",
      "description": "Гарантированная награда для Alchemist."
    },
    "build": {
      "client": 6998,
      "steam": 27026155
    },
    "versionNote": "Правило формирования списка подтверждено по снимку от 29 ноября; состав и цены зависят от версии клиента.",
    "current": {
      "summary": "Из коробки выпадает один случайный предмет стоимостью от 1 600 до 3 000 золота. У всех предметов в списке одинаковый шанс.",
      "rules": [
        {
          "title": "Alchemist",
          "text": "Всегда получает Aghanim’s Scepter.",
          "item": "item_ultimate_scepter"
        }
      ],
      "source": [
        "resource/addon_russian.txt:1005",
        "resource/addon_russian.txt:168"
      ]
    }
  },
  "sources": [
    "barebones.lua",
    "treasure.lua",
    "item_name.lua",
    "weight_random.lua",
    "math.lua",
    "ui_callback.lua",
    "roulette.vjs_c.js",
    "enchant.lua",
    "enchant.vjs_c.js",
    "item_present.lua",
    "item_cost.lua",
    "addon_russian.txt",
    "addon_english.txt",
    "items.txt",
    "npc_items_custom.txt",
    "npc_abilities_override.txt",
    "dota_abilities_russian.txt",
    "steam.inf"
  ],
  "workshop": {
    "id": "3320645051",
    "archiveDate": "2026-11-29"
  }
};
