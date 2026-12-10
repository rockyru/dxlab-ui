export default defineNuxtPlugin(() => {
  function resizeTextarea(el: HTMLTextAreaElement) {
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }

  function resizeAll() {
    document.querySelectorAll("textarea").forEach((el) => {
      resizeTextarea(el as HTMLTextAreaElement);
    });
  }

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target instanceof HTMLTextAreaElement) {
      resizeTextarea(target);
    }
  });

  const observer = new MutationObserver(() => {
    requestAnimationFrame(resizeAll);
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
    requestAnimationFrame(resizeAll);
  }
});
