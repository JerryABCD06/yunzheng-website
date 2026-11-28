(function () {
  "use strict";

  var dialog = document.getElementById("project-files-dialog");
  if (!dialog || typeof dialog.showModal !== "function") {
    return;
  }

  var triggers = document.querySelectorAll("[data-project-file]");
  var download = dialog.querySelector("[data-project-modal-download]");
  var projectName = dialog.querySelector("[data-project-modal-project]");
  var activeTrigger = null;

  function openDialog(trigger) {
    activeTrigger = trigger;

    if (projectName) {
      projectName.textContent = trigger.getAttribute("data-project-name") || "";
    }
    if (download) {
      download.setAttribute("href", trigger.getAttribute("href") || "#");
    }

    if (!dialog.open) {
      document.body.classList.add("project-modal-open");
      dialog.showModal();
    }
  }

  function unlockPage() {
    document.body.classList.remove("project-modal-open");
    if (activeTrigger) {
      activeTrigger.focus();
      activeTrigger = null;
    }
  }

  function closeDialog() {
    if (dialog.open) {
      dialog.close();
    }
    unlockPage();
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0) {
        return;
      }
      event.preventDefault();
      openDialog(trigger);
    });
  });

  dialog.querySelectorAll("[data-project-modal-close]").forEach(function (button) {
    button.addEventListener("click", closeDialog);
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      closeDialog();
    }
  });

  dialog.addEventListener("cancel", unlockPage);
  dialog.addEventListener("close", unlockPage);

  if (download) {
    download.addEventListener("click", closeDialog);
  }
})();
