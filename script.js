(function () {
  const quotes = [
    {
      text: "The most courageous act is still to think for yourself. Aloud.",
      author: "Coco Chanel"
    },
    {
      text: "Wonder is the beginning of wisdom.",
      author: "Socrates"
    },
    {
      text: "Do not wait to strike till the iron is hot; make it hot by striking.",
      author: "William Butler Yeats"
    },
    {
      text: "Everything you can imagine is real.",
      author: "Pablo Picasso"
    },
    {
      text: "The secret of getting ahead is getting started.",
      author: "Mark Twain"
    },
    {
      text: "What you do every day matters more than what you do once in a while.",
      author: "Gretchen Rubin"
    },
    {
      text: "A thing of beauty is a joy forever.",
      author: "John Keats"
    },
    {
      text: "No pressure, no diamonds.",
      author: "Thomas Carlyle"
    },
    {
      text: "Stay close to anything that makes you glad you are alive.",
      author: "Hafez"
    },
    {
      text: "The future depends on what you do today.",
      author: "Mahatma Gandhi"
    }
  ];

  const getRandomIndex = (currentIndex) => {
    if (quotes.length === 1) {
      return 0;
    }

    let nextIndex = currentIndex;
    while (nextIndex === currentIndex) {
      nextIndex = Math.floor(Math.random() * quotes.length);
    }
    return nextIndex;
  };

  const TwitterIcon = () =>
    React.createElement(
      "svg",
      {
        className: "twitter-mark",
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        focusable: "false"
      },
      React.createElement("path", {
        d: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 6.4 22H3.3l7.3-8.4L2.8 2h6.4l4.4 6.6L18.9 2Zm-1.1 17.9h1.7L8.2 4H6.4l11.4 15.9Z"
      })
    );

  function QuoteMachine() {
    const initialIndex = React.useMemo(() => getRandomIndex(-1), []);
    const [quoteIndex, setQuoteIndex] = React.useState(initialIndex);
    const quote = quotes[quoteIndex];
    const tweetHref =
      "https://twitter.com/intent/tweet?hashtags=quotes&text=" +
      encodeURIComponent(`"${quote.text}" - ${quote.author}`);

    const showNewQuote = () => {
      setQuoteIndex((currentIndex) => getRandomIndex(currentIndex));
    };

    return React.createElement(
      "section",
      { className: "stage", "aria-label": "Random quote machine" },
      React.createElement(
        "article",
        { id: "quote-box" },
        React.createElement(
          "header",
          { className: "quote-header" },
          React.createElement("p", { className: "quote-kicker" }, "Quote machine"),
          React.createElement(
            "span",
            { className: "quote-count", "aria-label": "Quote number" },
            String(quoteIndex + 1).padStart(2, "0")
          )
        ),
        React.createElement(
          "div",
          { className: "quote-body" },
          React.createElement("h1", { id: "text" }, quote.text),
          React.createElement("p", { id: "author" }, `- ${quote.author}`)
        ),
        React.createElement(
          "footer",
          { className: "quote-actions" },
          React.createElement(
            "a",
            {
              id: "tweet-quote",
              className: "action-link",
              href: tweetHref,
              target: "_blank",
              rel: "noopener noreferrer",
              title: "Tweet this quote",
              "aria-label": "Tweet this quote"
            },
            React.createElement(TwitterIcon)
          ),
          React.createElement(
            "button",
            {
              id: "new-quote",
              className: "action-button",
              type: "button",
              onClick: showNewQuote
            },
            "New quote"
          )
        )
      )
    );
  }

  ReactDOM.render(
    React.createElement(QuoteMachine),
    document.getElementById("root")
  );
})();
