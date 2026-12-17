const form = document.querySelector('form');
const input = document.querySelector('input');
const list = document.querySelector('#todo-list'); // the <ul>
const counter = document.querySelector('#task-counter');

function updateTaskCounter() {
  // Count only tasks that are NOT completed
  const activeTasks = list.querySelectorAll('li:not(.done)');
  counter.textContent = activeTasks.length + ' tasks left';
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const newTaskText = input.value;

  const newLi = document.createElement('li'); // 1) create <li>
  newLi.textContent = newTaskText;           // 2) put the text in it

  newLi.addEventListener('click', function () {
    newLi.classList.toggle('done');
    updateTaskCounter(); // update when toggling complete
  });

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';

  deleteButton.addEventListener('click', function (event) {
    event.stopPropagation();   // so clicking the button doesn’t toggle done
    newLi.remove();
    updateTaskCounter();       // update when deleting
  });

  newLi.appendChild(deleteButton);
  list.appendChild(newLi);     // 3) attach it to the <ul>
  updateTaskCounter();         // update after adding
});

// Set correct value on initial page load
updateTaskCounter();