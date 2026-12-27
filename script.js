// Opens artwork in a full-screen viewer. Without JavaScript the links still open the image.
(function () {
  var viewer = document.querySelector('.viewer');
  if (!viewer || !viewer.showModal) return;

  var pieces = Array.from(document.querySelectorAll('.piece'));
  var image = viewer.querySelector('img');
  var title = viewer.querySelector('p');
  var current = 0;

  function show(index) {
    current = (index + pieces.length) % pieces.length;
    var piece = pieces[current];
    image.src = piece.href;
    image.alt = piece.querySelector('img').alt;
    title.textContent = piece.dataset.title;
  }

  pieces.forEach(function (piece, index) {
    piece.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });

  viewer.addEventListener('click', function (event) {
    var step = event.target.dataset.step;
    if (step) show(current + Number(step));
    else if (event.target === image || 'close' in event.target.dataset) viewer.close();
  });

  viewer.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
