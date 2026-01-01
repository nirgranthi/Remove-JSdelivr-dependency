async function loadScript(url) {
    const response = await fetch(url);
    const scriptContent = await response.text();
    const script = document.createElement('script');
    script.textContent = scriptContent;
    document.body.appendChild(script); 
};

(async () => {
  await loadScript('https://raw.githubusercontent.com/nirgranthi/til/refs/heads/main/misc/haveagoodday.js');
})();