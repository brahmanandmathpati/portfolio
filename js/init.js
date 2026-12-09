/* Runs before first paint: marks the page as JS-enabled (or reduced-motion) so the
   build animations only apply when they can actually run. Kept as a separate file
   so the Content-Security-Policy can forbid inline scripts. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add(reduce ? 'reduce' : 'js');
})();
