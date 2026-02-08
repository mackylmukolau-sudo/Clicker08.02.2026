let clicks = 0;
let text = document.getElementById('p-text')

function handleClick() {
	clicks++;
	text.innerText = `clicks: ${clicks}.`;
}

function resetClicks() {
	clicks = 0;
	text.innerText = `clicks: ${clicks}.`;

}