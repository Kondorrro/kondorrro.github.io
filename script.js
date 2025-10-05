async function fetchCryptoData() {
    const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd";
    const res = await fetch(url);
    const data = await res.json();
    document.getElementById("btc-price").textContent = `$${data.bitcoin.usd.toLocaleString()}`;
    document.getElementById("eth-price").textContent = `$${data.ethereum.usd.toLocaleString()}`;
}

// Fetch 7-day chart data
async function fetchChartData() {
    const url = "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7";
    const res = await fetch(url);
    const data = await res.json();
    const prices = data.prices.map(p => ({ date: new Date(p[0]), price: p[1] }));

    const trace = {
        x: prices.map(p => p.date),
        y: prices.map(p => p.price),
        type: 'scatter',
        mode: 'lines',
        line: { color: '#00cc96' },
        name: 'BTC'
    };

    const layout = {
        title: 'Bitcoin Price (Last 7 Days)',
        paper_bgcolor: '#0e1117',
        plot_bgcolor: '#0e1117',
        font: { color: '#f0f0f0' }
    };

    Plotly.newPlot('chart', [trace], layout);
}

// Update prices every minute
fetchCryptoData();
fetchChartData();
setInterval(fetchCryptoData, 60000);
