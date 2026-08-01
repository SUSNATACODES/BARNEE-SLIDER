/**
 * Birthday Website - Music Player JavaScript
 * Sticky mini player with playlist support
 */

// ============================
// MUSIC PLAYER INITIALIZATION
// ============================
document.addEventListener('DOMContentLoaded', () => {
  initMusicPlayer();
});

// ============================
// MUSIC PLAYER
// ============================
let musicPlayer = null;
let currentTrackIndex = 0;
let isPlaying = false;
let audioContext = null;
let audioElement = null;

// Default playlist
const defaultPlaylist = [
  {
    title: "Happy Birthday",
    artist: "Traditional",
    src: "assets/audio/birthday-song.mp3",
    duration: "3:12"
  },
  {
    title: "Celebration",
    artist: "Party Mix",
    src: "assets/audio/celebration.mp3",
    duration: "3:15"
  },
  {
    title: "Wonderful Time",
    artist: "Acoustic Dreams",
    src: "assets/audio/wonderful.mp3",
    duration: "2:45"
  }
];

function initMusicPlayer() {
  musicPlayer = document.querySelector('.music-player');
  if (!musicPlayer) return;

  // Load saved state
  const savedState = JSON.parse(localStorage.getItem('music-player-state') || '{}');
  currentTrackIndex = savedState.trackIndex || 0;
  isPlaying = false;

  // Get playlist from config or use default
  const playlist = (window.BIRTHDAY_CONFIG && window.BIRTHDAY_CONFIG.music && window.BIRTHDAY_CONFIG.music.playlist) || defaultPlaylist;

  // DOM Elements
  const playBtn = musicPlayer.querySelector('.play-btn');
  const prevBtn = musicPlayer.querySelector('.prev-btn');
  const nextBtn = musicPlayer.querySelector('.next-btn');
  const progressBar = musicPlayer.querySelector('.music-progress-bar');
  const progressContainer = musicPlayer.querySelector('.music-progress');
  const trackName = musicPlayer.querySelector('.music-track-name');
  const trackArtist = musicPlayer.querySelector('.music-track-artist');
  const toggleBtn = musicPlayer.querySelector('.music-player-toggle');
  const playlistEl = musicPlayer.querySelector('.music-playlist');

  // Initialize audio
  audioElement = new Audio();
  audioElement.preload = 'metadata';

  // Set initial track info
  updateTrackInfo(playlist[currentTrackIndex]);

  // Play/Pause
  if (playBtn) {
    playBtn.addEventListener('click', () => togglePlay(playlist));
  }

  // Previous
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
      loadTrack(playlist[currentTrackIndex]);
      if (isPlaying) audioElement.play();
    });
  }

  // Next
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
      loadTrack(playlist[currentTrackIndex]);
      if (isPlaying) audioElement.play();
    });
  }

  // Progress bar click
  if (progressContainer) {
    progressContainer.addEventListener('click', (e) => {
      const rect = progressContainer.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      if (audioElement.duration) {
        audioElement.currentTime = pos * audioElement.duration;
      }
    });
  }

  // Audio events
  audioElement.addEventListener('timeupdate', () => {
    if (audioElement.duration) {
      const progress = (audioElement.currentTime / audioElement.duration) * 100;
      if (progressBar) progressBar.style.width = progress + '%';
    }
  });

  audioElement.addEventListener('ended', () => {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    loadTrack(playlist[currentTrackIndex]);
    audioElement.play();
  });

  audioElement.addEventListener('error', () => {
    // If audio file doesn't exist, show message but don't break
    console.log('Audio file not found. Add audio files to assets/audio/ folder.');
    isPlaying = false;
    updatePlayButton();
  });

  // Toggle player visibility
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      musicPlayer.classList.toggle('collapsed');
      const icon = toggleBtn.querySelector('span') || toggleBtn;
      icon.textContent = musicPlayer.classList.contains('collapsed') ? '🎵' : '✕';
    });
  }

  // Build playlist
  if (playlistEl) {
    playlistEl.innerHTML = '';
    playlist.forEach((track, index) => {
      const item = document.createElement('div');
      item.className = 'music-playlist-item' + (index === currentTrackIndex ? ' active' : '');
      item.textContent = `${track.title} - ${track.artist}`;
      item.addEventListener('click', () => {
        currentTrackIndex = index;
        loadTrack(playlist[currentTrackIndex]);
        audioElement.play();
        isPlaying = true;
        updatePlayButton();
        updatePlaylistActive();
      });
      playlistEl.appendChild(item);
    });
  }

  // Collapse by default on mobile
  if (window.innerWidth < 768) {
    musicPlayer.classList.add('collapsed');
  }

  // Save state on page unload
  window.addEventListener('beforeunload', () => {
    localStorage.setItem('music-player-state', JSON.stringify({
      trackIndex: currentTrackIndex,
      currentTime: audioElement.currentTime
    }));
  });
}

function togglePlay(playlist) {
  if (!audioElement) return;

  if (isPlaying) {
    audioElement.pause();
    isPlaying = false;
  } else {
    const currentTrack = playlist[currentTrackIndex];
    if (audioElement.src !== currentTrack.src) {
      loadTrack(currentTrack);
    }
    audioElement.play().catch(err => {
      console.log('Audio playback failed:', err);
    });
    isPlaying = true;
  }

  updatePlayButton();
}

function loadTrack(track) {
  if (!audioElement) return;
  audioElement.src = track.src;
  updateTrackInfo(track);
  updatePlaylistActive();
}

function updateTrackInfo(track) {
  if (!musicPlayer) return;

  const trackName = musicPlayer.querySelector('.music-track-name');
  const trackArtist = musicPlayer.querySelector('.music-track-artist');

  if (trackName) trackName.textContent = track.title || 'Unknown';
  if (trackArtist) trackArtist.textContent = track.artist || 'Unknown Artist';
}

function updatePlayButton() {
  if (!musicPlayer) return;

  const playBtn = musicPlayer.querySelector('.play-btn');
  if (playBtn) {
    playBtn.innerHTML = isPlaying ? '⏸' : '▶';
  }
}

function updatePlaylistActive() {
  if (!musicPlayer) return;

  const items = musicPlayer.querySelectorAll('.music-playlist-item');
  items.forEach((item, index) => {
    item.classList.toggle('active', index === currentTrackIndex);
  });
}

// ============================
// AUDIO VISUALIZER (Canvas)
// ============================
function initAudioVisualizer() {
  const canvas = document.querySelector('.audio-visualizer');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const isMobile = window.innerWidth < 768;

  canvas.width = isMobile ? 200 : 300;
  canvas.height = isMobile ? 40 : 60;

  let animationId;
  let bars = [];
  const barCount = isMobile ? 20 : 30;

  // Initialize bars
  for (let i = 0; i < barCount; i++) {
    bars.push({
      height: Math.random() * canvas.height,
      speed: Math.random() * 2 + 1,
      direction: Math.random() > 0.5 ? 1 : -1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const barWidth = canvas.width / barCount;

    bars.forEach((bar, i) => {
      // Update bar height
      bar.height += bar.speed * bar.direction;

      if (bar.height > canvas.height) {
        bar.height = canvas.height;
        bar.direction = -1;
      } else if (bar.height < 5) {
        bar.height = 5;
        bar.direction = 1;
      }

      // Draw bar
      const x = i * barWidth;
      const y = canvas.height - bar.height;

      const gradient = ctx.createLinearGradient(0, canvas.height, 0, y);
      gradient.addColorStop(0, '#FF6B9D');
      gradient.addColorStop(1, '#FFD6E8');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(x + 1, y, barWidth - 2, bar.height, 3);
      ctx.fill();
    });

    animationId = requestAnimationFrame(draw);
  }

  // Only animate when music is playing
  if (isPlaying) {
    draw();
  }

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    if (animationId) cancelAnimationFrame(animationId);
  });
}

// ============================
// SOUND EFFECTS
// ============================
function playSoundEffect(type) {
  const sounds = {
    click: 'assets/audio/click.mp3',
    pop: 'assets/audio/pop.mp3',
    success: 'assets/audio/success.mp3',
    magic: 'assets/audio/magic.mp3'
  };

  const sound = new Audio(sounds[type] || sounds.click);
  sound.volume = 0.3;
  sound.play().catch(() => {
    // Ignore autoplay restrictions
  });
}

// ============================
// BACKGROUND MUSIC TOGGLE
// ============================
function toggleBackgroundMusic() {
  const bgMusic = document.querySelector('.background-music');
  if (!bgMusic) return;

  if (bgMusic.paused) {
    bgMusic.play().catch(() => {});
  } else {
    bgMusic.pause();
  }
}
