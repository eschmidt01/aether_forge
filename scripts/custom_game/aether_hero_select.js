"use strict";

function PickHero(heroName) {
    // Send the choice to our Lua script
    GameEvents.SendCustomGameEventToServer("aether_hero_selected", { hero_name: heroName });

    // Hide this UI panel now that we have picked
    $.GetContextPanel().style.visibility = "collapse";
}