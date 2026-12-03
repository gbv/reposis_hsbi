function replaceMaskedEmails() {
  document.querySelectorAll("span.madress").forEach(span => {
    const address = span.textContent.replace(" [at] ", "@");
    const link = document.createElement("a");
    link.href = `mailto:${address}`;
    link.textContent = address;
    span.replaceWith(link);
  });
}

function removeGenreOptions(select, values) {
  Array.from(select.options).forEach(option => {
    if (values.includes(option.value)) {
      option.remove();
    }
  });
}

function setupGenreFilter(values) {
  const select = document.querySelector("select#genre");
  if (!select) {
    return;
  }
  removeGenreOptions(select, values);
  new MutationObserver(() => removeGenreOptions(select, values)).observe(select, {childList: true});
}

function init() {
  replaceMaskedEmails();
  setupGenreFilter(["series", "journal"]);
}

document.addEventListener("DOMContentLoaded", init);
