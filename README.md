1) Trigger point
The Data Alert is triggered at line 14 in app.js using:
```js
$("#testDataAlertBtn").click(function() {
        openDataAlert(`
            <h2>Data Alert Loaded</h2>
            <p>We can insert graph/table here</p>
        `);
    });
```

2)Function Called
The function that shows the Data Alert is at line 1 in app.js:
```js
function openDataAlert(htmlContent) {
        $("#dataAlertContent").html(htmlContent);
        $("#dataAlertBox").fadeIn(300);
    }
```
