const l = (...msg) => {
	// console.log(...msg);
}

let isShiftPressed = false;

// sets newly created tab as active unless it is a browser's internal tab or shift is pressed while opening the link
chrome.tabs.onCreated.addListener(tab => {
	if (tab.pendingUrl?.startsWith('chrome') || tab.openerTabId === undefined)
		return;
	if(isShiftPressed) {
		setTimeout(() => {
			chrome.tabs.update(tab.openerTabId, {
				active: true
			});
			l('Activated opener tab');
		}, 25);
	} else {
		setTimeout(() => {
			chrome.tabs.update(tab.id, {
				active: true
			});
			l('Activated new tab');
		}, 25);
	}
});

// listen to messages from content script and update the status of the shift key press
chrome.runtime.onConnect.addListener(port => {
	if (port.name === 'gk-enhancements') {
		l('Connection from a content script received');
		port.onMessage.addListener(request => {
			isShiftPressed = request.isShiftPressed
			l('Shift: ' + isShiftPressed);
		});
	}
});
