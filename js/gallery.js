
  function scrollGallery(direction) {
    const gallery = document.getElementById('game-gallery');
    const slideWidth = gallery.clientWidth;
    
    if (direction === 1 && gallery.scrollLeft + slideWidth >= gallery.scrollWidth - 5) {
      gallery.scrollTo({ left: 0, behavior: 'smooth' }); // loop back to start
    } else if (direction === -1 && gallery.scrollLeft <= 5) {
      gallery.scrollTo({ left: gallery.scrollWidth, behavior: 'smooth' }); // loop to end
    } else {
      gallery.scrollBy({ left: direction * slideWidth, behavior: 'smooth' });
    }
  }
