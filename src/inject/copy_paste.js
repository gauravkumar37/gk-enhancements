const isCodeEditor = (target) => target.closest('div.CodeMirror-code') !== null || target.closest('div.ak-editor-content-area') !== null || target.closest('div[contenteditable="true"]') !== null || target.closest('div.monaco-mouse-cursor-text') !== null || target.tagName === 'DATABRICKS-LAKEVIEW';

const isElementPastable = (target) => (target?.tagName === 'INPUT' && ['email', 'password', 'text', 'number', 'tel', 'url', 'search'].includes(target?.type)) || target.contentEditable === 'true' || target.tagName === 'TEXTAREA' || isCodeEditor(target);

// automatically copy the selected text except in input textbox, textarea or editable blocks
let lastCopiedText, mouseDownTarget;

document.addEventListener('mousedown', e => {
	l('mousedown', e.target);
	mouseDownTarget = e.target;
	if(e.button === 1 && isElementPastable(mouseDownTarget)) {
		e.preventDefault();
		l('middle click autoscroll prevented');
		return false;
	}
}, {});

document.addEventListener('mouseup', e => {
	l('mouseup', e.target);
	const selText = document.getSelection().toString();
	// if no selection or if single character is selected (by mistalke?) or if selection is the same as last copied (which happens when clicking the same div whose contents were selected), reset last copied text and return. Reset is done so that same contents can again be selected and copied
	if (selText.trim().length <= 1 || selText === lastCopiedText) {
		lastCopiedText = '';
		return;
	}
	// if selection started on input textbox, return
	if (
		(mouseDownTarget?.tagName === 'INPUT' && mouseDownTarget?.type === 'text') ||
		mouseDownTarget?.contentEditable === 'true' ||
		mouseDownTarget?.tagName === 'TEXTAREA' ||
		isCodeEditor(e.target)
	)
	return;
	l(`Copied: '${selText}'`);
	document.execCommand('copy');
	lastCopiedText = selText;
}, {passive: true});

// only enable this in non-linux or ff, vivaldi automatically does it
if(navigator.platform.toLowerCase().indexOf("linux") === -1 || navigator.userAgent.toLowerCase().indexOf("firefox") !== -1) {
	// paste on middle click in input textbox and textarea
	document.onauxclick = e => {
		if(e.button !== 1)
			return;
		const ele = e.target;
		l('middleclick', ele);
		if (isElementPastable(ele))
			document.execCommand('paste');
	}

	l('copy_paste');
}
