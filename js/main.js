
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('Welcome to FORUM ENIM 18.0').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 60); // 1000ms delay
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};