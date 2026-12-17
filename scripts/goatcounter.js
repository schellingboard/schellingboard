(function () {
  function path() {
    return location.host + location.pathname;
  }

  // Not the path GoatCounter passes in: it comes from the canonical link, which
  // docmd's router leaves on the first page that was opened.
  /** @type {{ endpoint: string, path: () => string, count?: (vars: { referrer: string }) => void }} */
  var counter = {
    endpoint: "https://schellingboard.goatcounter.com/count",
    path: path,
  };
  Object.assign(window, { goatcounter: counter });

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.v5.js";
  script.integrity =
    "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ";
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);

  document.addEventListener("docmd:page-mounted", function () {
    if (counter.count) counter.count({ referrer: "" });
  });
})();
