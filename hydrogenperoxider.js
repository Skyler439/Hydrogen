elements.hydrogenperoxide = {
    color: "#e0f288",
    behavior: behaviors.LIQUID,
    category: "liquids",
    state: "liquid",

    tempHigh: 80,
    stateHigh: "oxygen",

    tick: function(pixel) {
        if (isEmpty(pixel.x, pixel.y - 1)) {
            if (Math.random() < 0.002) {
                changePixel(pixel, "oxygen");
            }
        }
    },

    reactions: {
        rust: { elem1: "oxygen", chance: 0.05 },
        iron: { elem1: "oxygen", chance: 0.02 }
    }
}

// Allows liquid hydrogen + liquid oxygen to sometimes form hydrogen peroxide
elements.liquidhydrogen.reactions = elements.liquidhydrogen.reactions || {};

elements.liquidhydrogen.reactions.liquid_oxygen = {
    elem1: "hydrogenperoxide",
    elem2: "hydrogenperoxide",
    chance: 0.005
}