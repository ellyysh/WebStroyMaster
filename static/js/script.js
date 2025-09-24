let counter = 7846;
    setInterval(()=>{
      counter++;
      document.getElementById('counter').innerText = counter;
    },5000);

    const videoSection = document.querySelector('.video-section');
const video = document.getElementById('brandVideo');
const playPauseBtn = document.getElementById('playPauseBtn');
let isPlaying = false;

function togglePlayPause() {
  if (!isPlaying) {
    video.play();
    video.volume = 1;
    isPlaying = true;
    playPauseBtn.classList.add('hidden');
    playPauseBtn.textContent = '❚❚'; 
  } else {
    video.pause();
    isPlaying = false;
    playPauseBtn.classList.remove('hidden');
    playPauseBtn.textContent = '▶'; 
  }
}


playPauseBtn.addEventListener('click', togglePlayPause);


video.addEventListener('click', function(event) {

  if (event.target !== playPauseBtn) {
    togglePlayPause();
  }
});

videoSection.addEventListener('mouseenter', () => {
  if (isPlaying) {
    playPauseBtn.classList.remove('hidden');
  }
});

videoSection.addEventListener('mouseleave', () => {
  if (isPlaying) {
    playPauseBtn.classList.add('hidden');
  }
});


video.addEventListener('play', () => {
  setTimeout(() => {
    if (isPlaying) {
      playPauseBtn.classList.add('hidden');
    }
  }, 3000);
});


video.addEventListener('pause', () => {
  playPauseBtn.classList.remove('hidden');
});


video.addEventListener('ended', () => {
  isPlaying = false;
  playPauseBtn.classList.remove('hidden');
  playPauseBtn.textContent = '▶';
});

document.addEventListener('DOMContentLoaded', function() {
    const applicationButton = document.querySelector('.application-button');
    const modalOverlay = document.getElementById('modalOverlay');
    const closeButton = document.querySelector('.close-button');
    const applicationForm = document.getElementById('applicationForm');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const successMessage = document.getElementById('successMessage');
    const closeSuccessButton = document.getElementById('closeSuccessButton');
    const formContent = document.querySelector('.form-content');
    
    
    applicationButton.addEventListener('click', function() {
        modalOverlay.classList.add('active');
    
        applicationForm.reset();
        successMessage.style.display = 'none';
        applicationForm.style.display = 'block';
    });
    
 
    closeButton.addEventListener('click', function() {
        modalOverlay.classList.remove('active');
    });
    

    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
        }
    });
    
   
    applicationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
       
        loadingOverlay.classList.add('active');
        
        
        setTimeout(function() {
         
            loadingOverlay.classList.remove('active');
            
         
            applicationForm.style.display = 'none';
            successMessage.style.display = 'block';
        }, 2000);
    });
    

    closeSuccessButton.addEventListener('click', function() {
        modalOverlay.classList.remove('active');
    });
});



document.getElementById('applicationForm').addEventListener('submit', function(e) {
  e.preventDefault(); 
  
  
  fetch('/submit_form', {
      method: 'POST',
      body: new FormData(this)
  })
  .then(response => response.json())
  .then(data => {
      const messageDiv = document.getElementById('message');
      if (data.success) {
          messageDiv.innerHTML = '<p style="color: green;">' + data.message + '</p>';
          document.getElementById('applicationForm').reset(); // Очищаем форму
      } else {
          messageDiv.innerHTML = '<p style="color: red;">' + data.message + '</p>';
      }
  })
  .catch(error => {
      console.error('Error:', error);
      document.getElementById('message').innerHTML = '<p style="color: red;">Произошла ошибка.</p>';
  });
});