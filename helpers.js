export function debounceSearch(fn, delay = 400) {
  let timer;
  return function (value) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(value), delay);
  };
}