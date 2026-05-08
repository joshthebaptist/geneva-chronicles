const GAME_DATA = {
    titles: {
        game: 'Geneva Chronicles',
        subtitle: 'Seekers of Truth',
        chapter: 'Chapter 1: The Vanishing Pages'
    },

    backgrounds: [
        { id: 'apprentice', name: 'Apprentice Printer', desc: 'You worked at a printing house. You know books, ink, and the value of words.' },
        { id: 'merchant', name: "Merchant's Child", desc: 'You grew up in trade. You read people well and know the city markets.' },
        { id: 'scholar', name: 'Young Scholar', desc: 'You studied Latin and theology. Complex texts come naturally to you.' },
        { id: 'messenger', name: 'Orphan Messenger', desc: 'You know every alley and face in Geneva. Secrets travel through you.' },
        { id: 'carpenter', name: "Carpenter's Apprentice", desc: 'You work with your hands. You notice structural details others miss.' }
    ],

    traits: [
        { id: 'observant', name: 'Observant', desc: 'Notice hidden clues others overlook', icon: '\u{1F441}' },
        { id: 'persuasive', name: 'Persuasive', desc: 'Convince witnesses to share secrets', icon: '\u{1F5E3}' },
        { id: 'stealthy', name: 'Stealthy', desc: 'Move unseen through dangerous areas', icon: '\u{1F575}' },
        { id: 'intelligent', name: 'Intelligent', desc: 'Solve complex puzzles and ciphers', icon: '\u{1F4D6}' },
        { id: 'empathetic', name: 'Empathetic', desc: 'Sense emotions and true intentions', icon: '\u{2764}' }
    ],

    hairStyles: [
        { id: 'short', name: 'Short Cut' },
        { id: 'medium', name: 'Wavy Medium' },
        { id: 'long', name: 'Long Flow' },
        { id: 'curly', name: 'Curly Locks' },
        { id: 'tied', name: 'Tied Back' },
        { id: 'fluffy', name: 'Fluffy Volume' }
    ],

    hairColors: [
        { id: 'brown', name: 'Brown', color: '#5c3a1e' },
        { id: 'black', name: 'Black', color: '#1a1a1a' },
        { id: 'darkbrown', name: 'Dark Brown', color: '#3e2723' },
        { id: 'chestnut', name: 'Chestnut', color: '#6d4c2a' },
        { id: 'blonde', name: 'Blonde', color: '#c4a44a' },
        { id: 'auburn', name: 'Auburn', color: '#8b3a1a' }
    ],

    skinTones: [
        { id: 'fair', name: 'Fair', color: '#f5d6b8' },
        { id: 'olive', name: 'Olive', color: '#d4a574' },
        { id: 'tan', name: 'Tan', color: '#c4956a' },
        { id: 'brown', name: 'Brown', color: '#8b5e3c' },
        { id: 'darkbrown', name: 'Dark Brown', color: '#6d4c2a' },
        { id: 'deep', name: 'Deep Brown', color: '#4a3228' }
    ],

    clothesColors: [
        { id: 'blue', name: 'Blue', color: '#2c3e50' },
        { id: 'green', name: 'Green', color: '#2d5016' },
        { id: 'red', name: 'Red', color: '#8b1a1a' },
        { id: 'brown', name: 'Brown', color: '#5c4033' },
        { id: 'grey', name: 'Grey', color: '#4a4a4a' },
        { id: 'purple', name: 'Purple', color: '#4a1a5c' }
    ],

    cloakColors: [
        { id: 'none', name: 'No Cloak', color: null },
        { id: 'darkblue', name: 'Dark Blue', color: '#1a2a3a' },
        { id: 'forest', name: 'Forest Green', color: '#1a3a1a' },
        { id: 'burgundy', name: 'Burgundy', color: '#4a1a1a' },
        { id: 'grey', name: 'Grey', color: '#3a3a3a' },
        { id: 'brown', name: 'Brown', color: '#3a2a1a' }
    ],

    accessories: [
        { id: 'none', name: 'None' },
        { id: 'hat', name: 'Beret' },
        { id: 'scarf', name: 'Scarf' },
        { id: 'glasses', name: 'Spectacles' },
        { id: 'necklace', name: 'Pendant' }
    ],

    dialogues: {
        intro: {
            calvin: [
                "Welcome to Geneva. I am John Calvin.",
                "These are dangerous times. Truth is under attack.",
                "My friend Joshua tells me you wish to help us.",
                "Our city hides many secrets. Some are protected by powerful people.",
                "If you join us, you must commit to the truth — no matter the cost."
            ],
            joshua: [
                "Don't look so nervous. Calvin grows on you. Like ivy.",
                "I'm Joshua. I've been expecting you.",
                "We need sharp minds and brave hearts in Geneva right now.",
                "A manuscript has vanished from the printing house. Pages torn out.",
                "Whoever took them left clues. Which means they want to be found.",
                "Are you ready to begin?"
            ]
        },
        headquarters: {
            calvin_greetings: [
                "You return. Good. There is much work to do.",
                "I have been reviewing the evidence. Sit down.",
                "The Lord gives us mysteries so we may learn to seek.",
                "I was just reviewing the case notes."
            ],
            joshua_greetings: [
                "Ah, there you are! I was just organizing some notes.",
                "Welcome back. I've been thinking about our case.",
                "Perfect timing. I was about to review the clues.",
                "Come, come. I have something to show you."
            ],
            calvin_advice: [
                "Examine every detail. Truth is often found in the margins.",
                "Do not trust appearances. People wear masks in troubled times.",
                "The wise man listens more than he speaks.",
                "When the evidence seems contradictory, you have missed something."
            ],
            joshua_advice: [
                "Sometimes the best clue is the one that seems unimportant.",
                "Trust your instincts, but verify everything.",
                "People reveal more in what they don't say than what they do.",
                "A good investigator knows when to push and when to wait."
            ],
            calvin_about_joshua: [
                "Joshua is… a gift. His mind works differently than mine.",
                "He sees connections I might miss. We balance each other.",
                "He has been my closest friend since I arrived in Geneva.",
                "Sometimes I fear he trusts people too easily. But perhaps that is his strength."
            ],
            joshua_about_calvin: [
                "Calvin? He's the smartest person I've ever met. Don't tell him I said that.",
                "People see his sternness and miss his heart. He cares deeply about this city.",
                "We argue constantly. About theology, strategy, even food. But I trust him with my life.",
                "He needs someone to tell him when to rest. That's my unofficial role."
            ]
        },
        chapter1: {
            mission_brief: {
                calvin: [
                    "A manuscript from the printing house has been mutilated.",
                    "Pages containing our response to a false teacher have been removed.",
                    "This was not random vandalism. Someone wanted specific arguments silenced."
                ],
                joshua: [
                    "The printer saw a figure in a dark cloak fleeing toward the cathedral district.",
                    "We also found this near the scene. A torn piece of parchment with a strange symbol.",
                    "I've never seen this mark before. It might be our first real clue."
                ],
                player_options: [
                    { text: "Search the printing district", leadsTo: "printing_district" },
                    { text: "Examine the parchment symbol", leadsTo: "examine_symbol" },
                    { text: "Question witnesses nearby", leadsTo: "question_witnesses" }
                ]
            },
            printing_district: {
                description: "The printing district is quiet this morning. Paper scraps litter the cobblestones.",
                clues: [
                    "You find footprints in the mud near the back door — sizeable, perhaps a large man.",
                    "A piece of torn cloth, dark wool, caught on a loose nail by the window.",
                    "The lock was picked — not forced. This was the work of someone skilled."
                ]
            },
            examine_symbol: {
                description: "The symbol is a circle with a crossed key inside. Crudely drawn but deliberate.",
                clues: [
                    "The ink is high quality — not common ink. Used by wealthy households.",
                    "The symbol resembles an old seal. Perhaps a family crest or guild mark.",
                    "There's a faint watermark on the paper. French manufacture."
                ]
            },
            question_witnesses: {
                description: "The neighbors are wary but willing to talk.",
                clues: [
                    "Old Marta saw a stranger last night. 'Tall, moved like a soldier, not a thief.'",
                    "The baker's boy heard voices arguing in Latin before the theft.",
                    "A guardsman reports a known smuggler was seen near the printing house at midnight."
                ]
            }
        }
    },

    chapter1_npcs: [
        { id: 'old_marta', name: 'Old Marta', desc: 'An elderly woman who sees everything from her window.', dialogue: [
            'Ah, you must be the investigator I heard about.',
            'I was at my window. I can never sleep, you see.',
            'A tall man, dark cloak. Walked like a soldier.',
            'He carried something wrapped in cloth under his arm.',
            'He went toward the cathedral. That is all I know.'
        ]},
        { id: 'baker_boy', name: 'Thomas the Baker', desc: 'A young baker\'s apprentice with curious ears.', dialogue: [
            'I was delivering bread to the printing house early.',
            'I heard them before I saw them. Two men, arguing.',
            'They spoke in Latin. I know some — the priests taught me.',
            'One said something about "the truth must be silenced."',
            'Then I heard footsteps running. I dropped my bread and left.'
        ]},
        { id: 'guardsman', name: 'Captain Reinhardt', desc: 'A stern city guard captain.', dialogue: [
            'I do not have time for wild stories.',
            'But I will tell you this: a known smuggler named Caspar was seen near there.',
            'He works for whoever pays. No loyalty.',
            'If you find him, he will be at The Broken Keg tavern.',
            'Be careful. He has friends in low places.'
        ]}
    ],

    investigation_areas: [
        {
            id: 'printing_house',
            name: 'Printing House',
            x: 200, y: 250,
            clues: [
                { id: 'footprints', text: 'Muddy footprints by the back door.', found: false },
                { id: 'cloth', text: 'A torn piece of dark wool on a nail.', found: false },
                { id: 'lock', text: 'The lock was picked with precision.', found: false }
            ]
        },
        {
            id: 'back_alley',
            name: 'Back Alley',
            x: 450, y: 350,
            clues: [
                { id: 'parchment', text: 'A torn parchment scrap with a strange symbol.', found: false },
                { id: 'footprints2', text: 'Footprints leading toward the cathedral.', found: false },
                { id: 'dropped_coin', text: 'A French coin, recently minted.', found: false }
            ]
        },
        {
            id: 'cathedral_square',
            name: 'Cathedral Square',
            x: 650, y: 200,
            clues: [
                { id: 'witness', text: 'Old Marta saw a tall man in a cloak.', found: false },
                { id: 'symbol_wall', text: 'The same strange symbol scratched into a wall.', found: false },
                { id: 'whisper', text: 'Rumors of a secret meeting tonight.', found: false }
            ]
        }
    ]
};
