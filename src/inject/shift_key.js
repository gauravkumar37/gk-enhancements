// send shift state to extension so that it can decide whether to focus newly opened tabs
let isConnected = false, port;
try {
	port = chrome.runtime.connect({'name': 'gk-enhancements'});
	l('Connected to the extension');
	isConnected = true;
	port.onDisconnect.addListener(() => {
		l('Disconnected from the extension');
		isConnected = false;
	});
} catch (e) {
	console.error('Error connecting to the extension: ' + e);
}

const sendShiftStatus = e => {
	if(isConnected)
		port.postMessage({isShiftPressed: e.shiftKey});
	return true;
};
document.addEventListener('keydown', sendShiftStatus);
document.addEventListener('keyup', sendShiftStatus);
