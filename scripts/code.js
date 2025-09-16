(function(window, undefined){
 
	//window.editorVersion = window.top.DocsAPI.DocEditor.version();
 
	window.timer = null;
 
    window.Asc.plugin.button = function(id)  {
		this.executeCommand("close", "");
    };
	
	window.Asc.plugin.init = function()  {
		
		switch (window.Asc.plugin.info.editorType) {
			case 'word': 
			case 'slide':
				var w = new Array;
				var props = parent.editor.asc_getCoreProps();
				var category = props.asc_getCategory();
				if(category)
					w = category.split(";");
				var i = w.findIndex(function(el){ if (el == "confidential") return true});
				if(i != -1){
					w.splice(i,1);
				}
				else{
					w.push("confidential");
				}
				props.asc_putCategory(w.join(";"));
				parent.editor.asc_setCoreProps(props);
				// Optionally autosave can be accomplished
				//window.Asc.plugin.callCommand(function (){ Api.Save(); }, false, true);
				break;
			case 'cell': {
				var w = new Array;
				var props = parent.Asc.editor.asc_getCoreProps();
				var category = props.asc_getCategory();
				if(category)
					w = category.split(";");
				var i = w.findIndex(function(el){ if (el == "confidential") return true});
				if(i != -1){
					w.splice(i,1);
				}
				else{
					w.push("confidential");
				}
				props.asc_putCategory(w.join(";"));
				parent.Asc.editor.asc_setCoreProps(props);
				// Optionally autosave can be accomplished
				//window.Asc.plugin.callCommand(function (){ Api.Save(); }, false, true);
				break;
			}
		}

		window.setTimeout( window.Asc.plugin.button(), 10);

		for(i=0; i<parent.frames.length; i++){
			var f = parent.frames[i];
			if(f.name == "iframe_asc.{5E31BB63-A87B-9F69-962B-2EAF1BA250FE}"){
				window.setTimeout(f.Asc.plugin.event_onDocumentContentReady(),20);
				break;
			}
		}
	};

})(window, undefined);
