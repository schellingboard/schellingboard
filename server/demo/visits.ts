const HOST = "demo.schellingboard.org";
const COUNTER = "https://schellingboard.goatcounter.com/count";

// Not GoatCounter's own count.js: that always sends the query string, which here
// can hold sign-in tokens and what a visitor searched for.
export const VISIT_SCRIPT = `(function () {
  if (location.host !== "${HOST}" || navigator.webdriver) return;
  var from = document.referrer;
  if (from.indexOf(location.origin + "/") === 0) return;
  navigator.sendBeacon("${COUNTER}?" + new URLSearchParams({
    p: "${HOST}/",
    t: "Public demo",
    r: from,
    s: screen.width
  }));
})();`;
