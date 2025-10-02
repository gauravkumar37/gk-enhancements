// wraps selected words around double quotes
const input = document.querySelector("form[action='/search'] textarea[name='q']");
if(input) {
	l(input);
	window.addEventListener('keypress', e => {
		if(e.target === input && e.code === 'Quote' && input.selectionStart !== input.selectionEnd) {
			const q = input.value;
			const selStart = input.selectionStart;
			const selEnd = input.selectionEnd;
			const selText = q.substr(selStart, selEnd-selStart);
			l(`Selection: ${selText}`);
			if(q.substr(selStart-1, 1) === '"' && q.substr(selEnd, 1) === '"') {
				input.value = q.substr(0, selStart-1) + selText + q.substr(selEnd+1);
				input.setSelectionRange(selStart-1, selEnd-1);
				l('Removed double quotes');
			} else {
				if(selText[selText.length - 1] === " ") {
					input.value = q.substr(0, selStart) + '"' + selText.trim() + '" ' + q.substr(selEnd)
					input.setSelectionRange(selStart+1, selEnd);
				} else {
					input.value = q.substr(0, selStart) + '"' + selText + '"' + q.substr(selEnd)
					input.setSelectionRange(selStart+1, selEnd+1);
				}
				l('Inserted double quotes');
			}
			e.preventDefault();
		}
	});
}
