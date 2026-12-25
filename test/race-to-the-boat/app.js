// Race to the Boat: offline cache, and the way back to the arcade.
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
if (/\/test\/[^/]+\/(index\.html)?$/.test(location.pathname)) document.querySelectorAll('a[href="../"]').forEach((a) => { a.href = "../../"; });
