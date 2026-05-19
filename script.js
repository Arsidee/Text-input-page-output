document.getElementById('display-btn').addEventListener('click', function() {
  var input = document.getElementById('text-input').value;

  if (input !== '') {
    document.getElementById('output').textContent = input;
  }
});
