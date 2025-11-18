function openDataAlert(htmlContent) {
        $("#dataAlertContent").html(htmlContent);
        $("#dataAlertBox").fadeIn(300);
    }

function closeDataAlert() {
        $("#dataAlertBox").fadeOut(300);
    }

$(document).on("click", ".dataAlertCloseBtn", function() {
        closeDataAlert();
    });

$("#testDataAlertBtn").click(function() {
        openDataAlert(`
            <h2>Data Alert Loaded</h2>
            <p>We can insert graph/table here</p>
        `);
    });

$(document).on("keydown", function(e) {
        if (e.key === "Escape") closeDataAlert();
    });
