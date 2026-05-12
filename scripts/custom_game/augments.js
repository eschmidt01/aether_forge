function OnShowDraft(data) {
    $("#DraftPanel").RemoveClass("Hidden");
    $("#Label1").text = data.option1;
    $("#Label2").text = data.option2;
}

function SelectOption(num) {
    $("#DraftPanel").AddClass("Hidden");
    // Tell Lua which one was picked
    GameEvents.SendCustomGameEventToServer("augment_selected", { choice: num });
}

(function() {
    GameEvents.Subscribe("show_augment_draft", OnShowDraft);
})();