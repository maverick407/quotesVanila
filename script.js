const apiUrl = "https://zenquotes.io/api/quotes/";

async function fetchQuotes() {
  console.log("Fetching quotes from API...");
  const response = await fetch(apiUrl);
  var data = await response.json();
  console.log(data);

  var quotes = data.map((item) => {
    item.viewed = false;
    return item;
  });

  if (localStorage.getItem("quotes")) {
    localStorage.clear("quotes");
  }

  localStorage.setItem(
    "quotes",
    JSON.stringify({
      data: quotes,
      timestamp: Date.now(),
    })
  );
  console.log(quotes);
  getQuotes();
}

function getQuotes() {
  console.log("Getting quotes from cache...");
  var now = Date.now();
  var expiry = 24 * 60 * 60 * 1000;
  var cached = JSON.parse(localStorage.getItem("quotes"));
  console.log(cached);
  if (cached && now - expiry < cached.timestamp) {
    var unread = cached.data.filter((q) => !q.viewed);
    console.log(unread);
    if (unread != 0) {
        var randomIndex = Math.floor(Math.random() * unread.length);
        console.log(randomIndex);
        var quote = unread[randomIndex];
        document.getElementById("quote").innerText = quote.q;
        document.getElementById("author").innerText = "- " + quote.a;
        console.log(quote);
        quote.viewed = true;
        localStorage.setItem("quotes", JSON.stringify(cached));
    } else {
      fetchQuotes();
    }
  } else {
    fetchQuotes();
  }
}
