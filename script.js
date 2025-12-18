// Halimbawa: Hanapin ang pampublikong video gamit ang YouTube Data API (para sa Creative Commons)
document.getElementById('searchBtn').addEventListener('click', async () => {
  const searchQuery = document.getElementById('videoSearch').value;
  const apiKey = 'YOUR_YOUTUBE_API_KEY'; // Kumuha ng libreng API key sa Google Cloud
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchQuery}&videoLicense=creativeCommon&type=video&key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    const videosContainer = document.getElementById('videosContainer');
    videosContainer.innerHTML = '';

    // Ipakita ang mga nakitang video
    data.items.forEach(item => {
      const videoDiv = document.createElement('div');
      videoDiv.className = 'video-card';
      videoDiv.innerHTML = `
        <img src="${item.snippet.thumbnails.medium.url}" alt="${item.snippet.title}">
        <h3>${item.snippet.title}</h3>
        <p>${item.snippet.description}</p>
        <a href="https://www.youtube.com/watch?v=${item.id.videoId}" target="_blank">Panoorin sa YouTube (I-download lamang kung pinapayagan)</a>
      `;
      videosContainer.appendChild(videoDiv);
    });
  } catch (error) {
    console.error('Error sa paghahanap:', error);
  }
});

// Halimbawa: I-upload ang sariling video (para sa lokal na pag-save muna)
document.getElementById('uploadBtn').addEventListener('click', () => {
  const file = document.getElementById('videoUpload').files[0];
  if (file) {
    // Gumawa ng link para i-download ang sariling video
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(file);
    downloadLink.download = file.name;
    downloadLink.click();
    alert('I-download na ang iyong video! Maaari mong ibahagi ito sa iba sa pamamagitan ng website kapag na-set up na ang server.');
  } else {
    alert('Pumili muna ng video na i-upload!');
  }
});
