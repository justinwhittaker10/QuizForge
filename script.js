const button = document.getElementById('generateBtn');
const notes= document.getElementById('notes');
const output= document.getElementById('output');

button.addEventListener('click',function()  {
    const text = notes.value;
    if (text=='') {
        output.innerHTML = 'Please enter some notes first.';
        return;
    }
    output.innerHTML = 'Generating quiz...';
});

    