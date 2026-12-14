(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", function () {
        var form = document.getElementById("reminder-form");
        var nameInput = document.getElementById("medicine-name");
        var timeInput = document.getElementById("reminder-time");
        var notesInput = document.getElementById("reminder-notes");
        var statusBox = document.getElementById("form-status");
        var reminderList = document.getElementById("reminder-list");
        var emptyState = document.getElementById("empty-state");

        if (!form || !nameInput || !timeInput || !notesInput || !statusBox || !reminderList || !emptyState) {
            return;
        }

        function setStatus(message, type) {
            statusBox.textContent = message;
            statusBox.className = "form-status";
            if (message && type === "error") {
                statusBox.classList.add("is-error");
            } else if (message && type === "success") {
                statusBox.classList.add("is-success");
            }
        }

        function updateEmptyState() {
            var hasItems = reminderList.querySelectorAll(".reminder-item").length > 0;
            emptyState.hidden = hasItems;
        }

        function buildReminderItem(name, time, notes) {
            var item = document.createElement("li");
            item.className = "reminder-item";

            var details = document.createElement("div");
            details.className = "reminder-details";

            var nameEl = document.createElement("span");
            nameEl.className = "reminder-name";
            nameEl.textContent = name;

            var timeEl = document.createElement("span");
            timeEl.className = "reminder-time";
            timeEl.textContent = "Time: " + time;

            details.appendChild(nameEl);
            details.appendChild(timeEl);

            if (notes) {
                var notesEl = document.createElement("span");
                notesEl.className = "reminder-notes";
                notesEl.textContent = "Notes: " + notes;
                details.appendChild(notesEl);
            }

            var removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "btn-remove";
            removeBtn.textContent = "Remove";
            removeBtn.setAttribute("aria-label", "Remove " + name + " at " + time);

            item.appendChild(details);
            item.appendChild(removeBtn);

            return item;
        }

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var name = nameInput.value.trim();
            var time = timeInput.value.trim();
            var notes = notesInput.value.trim();

            if (!name && !time) {
                setStatus("Please enter a medicine name and choose a reminder time.", "error");
                nameInput.focus();
                return;
            }

            if (!name) {
                setStatus("Please enter a medicine name before adding a sample reminder.", "error");
                nameInput.focus();
                return;
            }

            if (!time) {
                setStatus("Please choose a reminder time before adding a sample reminder.", "error");
                timeInput.focus();
                return;
            }

            var newItem = buildReminderItem(name, time, notes);
            reminderList.appendChild(newItem);
            updateEmptyState();

            form.reset();
            setStatus("Added temporary sample reminder for \"" + name + "\" at " + time + " (not saved).", "success");
            nameInput.focus();
        });

        reminderList.addEventListener("click", function (event) {
            var removeBtn = event.target.closest(".btn-remove");
            if (!removeBtn) {
                return;
            }

            var item = removeBtn.closest(".reminder-item");
            if (!item) {
                return;
            }

            var nameEl = item.querySelector(".reminder-name");
            var label = nameEl ? nameEl.textContent : "sample reminder";

            item.remove();
            updateEmptyState();
            setStatus("Removed \"" + label + "\" from the temporary list.", "success");
        });

        updateEmptyState();
    });
})();
