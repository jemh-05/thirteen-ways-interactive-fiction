// Created with Squiffy 7.0.0
// https://github.com/textadventures/squiffy
var story = {};
story.id = "0c4a9736-c7c3-4b11-8915-eb5e582f5d04";
story.projectId = "fbb0d93b-5708-4b6f-a7dc-b9cd2ae5b093";
story.expressions = true;
story.persistent = ["poem_I","poem_II","poem_III","poem_IV","poem_V","poem_VI","poem_VII","poem_VIII","poem_XI","poem_XII","poem_XIII"];
story.start = "_default";
story.sections = {
    "_default": {
        "text": "Hello, Mr. Stevens. It's a lovely day today. Shall we journey? \n\n{{passage \"Yes\"}}\n",
        "passages": {
            "Yes": {
                "text": "{{#if poem_I and poem_II and poem_III and poem_IV and poem_V and poem_VI and poem_VII and poem_VIII and poem_XI and poem_XII and poem_XIII}}\n\nYou have wandered through every path.\nThere is something waiting for you.\n\n{{section \"final_poems\" text=\"Discover what you have found\"}}\n\n{{else}}\n\n_You collect your things. You see something on your table. Take a look at it._\n\n{{section \"item_note\" text=\"Leather Notebook\" set=\" item=\\\"notebook\\\"\"}}\n\n{{/if}}\n\n"
            }
        }
    },
    "item_note": {
        "text": "{{#if item=\"notebook\"}}\n_You tuck the notebook into your bag. You never know when inspiration will strike!_\n{{/if}}\n\n{{section \"_continue1\" text=\"Continue...\"}}"
    },
    "_continue1": {
        "clear": true,
        "text": "Now, what destination did you have in mind?\n\n{{section \"The Wood\"}}\n\n{{section \"A Friend's House\"}}\n\n{{section \"The Mind\"}}\n\n{{section \"Connecticut\"}}\n"
    },
    "final_poems": {
        "text": "Two gifts, for you who have written much. \n\n{{#animate \"typewriter\"}}When the blackbird flew out of sight,   \nIt marked the edge   \nOf one of many circles.     \n{{/animate}}\n\n\n{{section \"_continue2\" text=\"Continue\"}}"
    },
    "_continue2": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}At the sight of blackbirds   \nFlying in a green light,   \nEven the bawds of euphony   \nWould cry out sharply.       \n{{/animate}}\n\n\n{{section \"_continue3\" text=\"Continue\"}}"
    },
    "_continue3": {
        "clear": true,
        "text": "{{#animate \"fadeIn\"}}\n13 Ways of Looking at a Blackbird\n\nEnd.\n{{/animate}}\n"
    },
    "The Wood": {
        "text": "Ah yes! Splendid. I always did love the trees. \n\n_You walk on a dirt pathway through the brush. It is that moment in autumn when the tree branches clutch onto their last green, and the ground is covered in a carpet of moist leaves. The air is wet, a sodden stench carried on the wind._\n\nHuh. Two roads diverging. Where have I heard this one before? Would you like to go {{section \"left\"}} or {{section \"right\"}}? \n\nOr, {{section \"turn back.\"}}\n"
    },
    "left": {
        "text": "Ah yes! Splendid. I always did love lefts. \n\n_You continue on and see a tall oak. Sitting in its branches are three blackbirds._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue4\" text=\"Continue\"}}"
    },
    "_continue4": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}I was of three minds,   \nLike a tree   \nIn which there are three blackbirds.  \n{{/animate}}\n\n\n{{restart text=\"Play again\"}}\n",
        "attributes": [
            "poem_II"
        ]
    },
    "right": {
        "text": "Ah yes! Splendid. I always did love rights. \n\n_You continue on, and the trees clear. You walk and find yourself at the edge of a cliff. Below you is a valley. The wind picks up, and a blackbird flits past you._\n\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue5\" text=\"Continue\"}}"
    },
    "_continue5": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}The blackbird whirled in the autumn winds.   \nIt was a small part of the pantomime.    \n{{/animate}}\n\n\n{{restart text=\"Play again\"}}\n",
        "attributes": [
            "poem_III"
        ]
    },
    "turn back.": {
        "text": "_You turn back around when you begin to hear the telltale gush of water. It must be the river. Soon, it will be frozen over. For now, it rushes onward. In the distance, a blackbird sings her song._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue6\" text=\"Continue\"}}"
    },
    "_continue6": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}The river is moving.   \nThe blackbird must be flying.      \n{{/animate}}\n\n\n{{restart text=\"Play again\"}}\n\n",
        "attributes": [
            "poem_XII"
        ]
    },
    "A Friend's House": {
        "text": "Some company is always nice. Into town we go! \n\n_You walk through town, the houses lining the road in neat rows. Warmth spills out from their curtained windows. You see the silhouettes of a man and a woman. They stand side by side until the man steps behind her and wraps his arms around her waist. With their outlines merged, they become some black, winged creature._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue7\" text=\"Continue\"}}"
    },
    "_continue7": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}A man and a woman   \nAre one.   \nA man and a woman and a blackbird   \nAre one.      \n{{/animate}}\n\n\n{{section \"_continue8\" text=\"Continue\"}}",
        "attributes": [
            "poem_IV"
        ]
    },
    "_continue8": {
        "clear": true,
        "text": "_You put your notebook away and walk along the road until you approach the house of your dear friend, William Carlos Williams. The exterior is warm and welcoming: Williams did always have a better eye for decor than you._\n\n_You knock on the door and step inside, grateful for the reprieve from the cold. Williams offers you tea and tells you to make yourself comfortable in a large, red armchair. The chair sits beside the most striking part of the house—its long, sweeping windows. They let the blue, winter light\ninto the living room._\n\n{{section \"_continue9\" text=\"Continue\"}}"
    },
    "_continue9": {
        "clear": true,
        "text": "_It had rained a few days before, and icicles line the window frame. A bird perches on the sill outside._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue10\" text=\"Continue\"}}"
    },
    "_continue10": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}Icicles filled the long window   \nWith barbaric glass.   \nThe shadow of the blackbird   \nCrossed it, to and fro.   \nThe mood   \nTraced in the shadow   \nAn indecipherable cause.      \n{{/animate}}\n\n\n{{section \"_continue11\" text=\"Continue\"}}",
        "attributes": [
            "poem_VI"
        ]
    },
    "_continue11": {
        "clear": true,
        "text": "_You stay through the whole day and into the night. It begins to snow outside, and it piles into dainty, white mounds on the limbs of the trees beyond the window. You decide to write one last poem for the day._ \n\nToday has been quite poetically fruitful!\n\n\n{{section \"_continue12\" text=\"Continue\"}}"
    },
    "_continue12": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}It was evening all afternoon.   \nIt was snowing   \nAnd it was going to snow.   \nThe blackbird sat   \nIn the cedar-limbs.      \n{{/animate}}\n\n\n{{restart text=\"Play again\"}}\n\n",
        "attributes": [
            "poem_XIII"
        ]
    },
    "The Mind": {
        "text": "Ah, the most terrifying place for the artist to journey. Feeling brave today, aren't we, Mr. Stevens?\n\n_You make your way to the carpeted section of your living room. You brush some dust off with your hand (note to self: vacuum) and sit cross-legged. You shut your eyes, focusing on the filmy orange of your eyelids. Try to focus on {{section \"nothing\" text=\"nothing at all._\"}}\n"
    },
    "nothing": {
        "text": "",
        "jsIndex": 0
    },
    "wake up": {
        "clear": true,
        "text": "You've retreated into your mind. \n\nWhat shall we do now? \n\n{{section \"Explore beauty\"}}\n\n{{section \"Explore knowledge\"}}\n"
    },
    "Explore beauty": {
        "text": "_You contemplate beauty. You contemplate for a while. Then, a blackbird whistles outside your window. Your concentration has been broken. And yet..._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue13\" text=\"Continue\"}}"
    },
    "_continue13": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}I do not know which to prefer,   \nThe beauty of inflections   \nOr the beauty of innuendoes,   \nThe blackbird whistling   \nOr just after.       \n{{/animate}}\n\n\n{{restart text=\"Play again\"}}\n\n",
        "attributes": [
            "poem_V"
        ]
    },
    "Explore knowledge": {
        "text": "_You contemplate knowledge. You consider what you know. It is not much. Perhaps it is nothing at all. You begin to spiral down into an abyss,_\n\n_down_ \n\n_down_ \n\n_down._\n\n{{section \"_continue14\" text=\"Continue\"}}"
    },
    "_continue14": {
        "clear": true,
        "text": "_There is nothing here. Nothing except...poetry. And her gorgeous, supreme form. It looks vaguely like a blackbird._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue15\" text=\"Continue\"}}"
    },
    "_continue15": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}I know noble accents   \nAnd lucid, inescapable rhythms;   \nBut I know, too,   \nThat the blackbird is involved   \nIn what I know.         \n{{/animate}}\n\n\n{{restart text=\"Play again\"}}\n\n",
        "attributes": [
            "poem_VIII"
        ]
    },
    "Connecticut": {
        "text": "Okay, interesting choice. \n\n...\n\nNo no, no judgment here Mr. Stevens. Let's go!\n\n_You board the train to Connecticut. You watch as trees and foliage rush and blur in the frame of the window. Darkness as you enter the tunnel, then light as you emerge. For a moment, however, it looks like the darkness has stuck and clustered in the window's corner. Blackbirds? No. You shake your head. Simply a reflection._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue16\" text=\"Continue\"}}"
    },
    "_continue16": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}He rode over Connecticut   \nIn a glass coach.   \nOnce, a fear pierced him,   \nIn that he mistook   \nThe shadow of his equipage   \nFor blackbirds.    \n{{/animate}}\n\n\n{{section \"_continue17\" text=\"Continue\"}}",
        "attributes": [
            "poem_XI"
        ]
    },
    "_continue17": {
        "clear": true,
        "text": "_You descend onto the train station platform. The day is cold and bright._\n\nLovely, lovely Connecticut. Where to next?\n\n{{section \"Haddam\"}}\n\n{{section \"The Mountains\"}}\n"
    },
    "Haddam": {
        "text": "Haddam? Very well, you're the boss...\n\n_Haddam is split by the river. You walk across the bridge, looking down at the water's depths. It shimmers in the midday sun, although a bitter wind whips your jacket. You spot a reedy man down by the bank, fishing. A blackbird hops about on the sand, but the man pays it no mind._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue18\" text=\"Continue\"}}"
    },
    "_continue18": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}O thin men of Haddam,   \nWhy do you imagine golden birds?   \nDo you not see how the blackbird   \nWalks around the feet   \nOf the women about you?    \n{{/animate}}\n\n\n{{restart text=\"Play again\"}}\n",
        "attributes": [
            "poem_VII"
        ]
    },
    "The Mountains": {
        "text": "Not to hike them, I presume. \n\n_You gaze at the snow-capped behemoths and wonder how Nature sculpted something so very massive. So very still._ \n\n_A blackbird joins you at your perch. It remains as still as the mountains before you. In its black eye, black like empty cosmos, you see yourself._\n\n{{#if item = \"notebook\"}}\nYou are overcome by the image and decide to write a poem...\n{{/if}}\n\n{{section \"_continue19\" text=\"Continue\"}}"
    },
    "_continue19": {
        "clear": true,
        "text": "{{#animate \"typewriter\"}}Among twenty snowy mountains,   \nThe only moving thing   \nWas the eye of the blackbird.   \n{{/animate}}\n\n\n{{restart text=\"Play again\"}}\n\n",
        "attributes": [
            "poem_I"
        ]
    }
};
story.js = [
	(squiffy, get, set) => {
		squiffy.ui.transition(() => new Promise(resolve => {
		    const blackout = document.createElement("div");
		    Object.assign(blackout.style, {
		        position: "fixed", inset: "0", background: "black",
		        opacity: "0", transition: "opacity 3s ease-in"
		    });
		    squiffy.element.appendChild(blackout);
		    // Fade to black
		    requestAnimationFrame(() => blackout.style.opacity = "1");
		    setTimeout(() => {
		        squiffy.story.go("wake up");
		        // Fade back in, then tidy up
		        blackout.style.opacity = "0";
		        blackout.addEventListener("transitionend", () => {
		            blackout.remove();
		            resolve();
		        }, { once: true });
		    }, 4000);
		}));
	},
];