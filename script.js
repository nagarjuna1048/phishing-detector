// ===============================
// PHISHGUARD - script.js
// Frontend demo (validation only)
// ===============================

let scannerType = "url";

// -------------------------------
// Change Scanner Tabs
// -------------------------------
function changeScanner(type) {

    scannerType = type;

    const tabs = document.querySelectorAll(".tab");

    tabs.forEach(tab => tab.classList.remove("active"));

    if (type === "url") tabs[0].classList.add("active");
    if (type === "domain") tabs[1].classList.add("active");
    if (type === "ip") tabs[2].classList.add("active");
    if (type === "file") tabs[3].classList.add("active");

    if (type === "file") {
        document.getElementById("urlScanner").style.display = "none";
        document.getElementById("fileScanner").style.display = "block";
    } else {
        document.getElementById("urlScanner").style.display = "block";
        document.getElementById("fileScanner").style.display = "none";
    }

}

// -------------------------------
// Validation
// -------------------------------

function isValidURL(text) {

    const regex = /^(https?:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/;

    return regex.test(text);

}

function isValidDomain(text) {

    const regex = /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

    return regex.test(text);

}

function isValidIP(text) {

    const regex =
        /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

    return regex.test(text);

}

// -------------------------------
// Start Scan
// -------------------------------

function startScan() {

    const input = document.getElementById("scanInput").value.trim();

    if (input === "") {

        alert("Please enter a URL, Domain or IP.");

        return;

    }

    let valid = false;

    if (scannerType === "url")
        valid = isValidURL(input);

    if (scannerType === "domain")
        valid = isValidDomain(input);

    if (scannerType === "ip")
        valid = isValidIP(input);

    if (!valid) {

        alert("Invalid " + scannerType + ".");

        return;

    }

    runProgress(input);

}

// -------------------------------
// Progress Animation
// -------------------------------

function runProgress(input) {

    const section = document.getElementById("progressSection");

    const bar = document.getElementById("progressBar");

    const status = document.getElementById("scanStatus");

    section.style.display = "block";

    let width = 0;

    bar.style.width = "0%";

    const interval = setInterval(() => {

        width += 5;

        bar.style.width = width + "%";

        if (width < 30)
            status.innerHTML = "Checking input format...";

        else if (width < 60)
            status.innerHTML = "Analyzing...";

        else if (width < 90)
            status.innerHTML = "Preparing report...";

        else
            status.innerHTML = "Completed.";

        if (width >= 100) {

            clearInterval(interval);

            generateReport(input);

        }

    }, 80);

}

// -------------------------------
// Report
// -------------------------------

function generateReport(input) {

    document.getElementById("riskScore").innerHTML = "N/A";
    document.getElementById("threatType").innerHTML = "Not Determined";
    document.getElementById("status").innerHTML =
        "<span class='safe'>Format Valid</span>";
    document.getElementById("recommendation").innerHTML =
        "Use a threat intelligence service (Google Safe Browsing, VirusTotal, etc.) before trusting this resource.";

    saveHistory(
        input,
        scannerType.toUpperCase(),
        "N/A",
        "Format Valid"
    );

}

// -------------------------------
// File Scan
// -------------------------------

function scanFile() {

    const file =
        document.getElementById("fileInput").files[0];

    if (!file) {

        alert("Please choose a file.");

        return;

    }

    alert(
        "File selected: " +
        file.name +
        "\n\nReal malware scanning requires a backend antivirus engine or API."
    );

}

// -------------------------------
// Local Storage History
// -------------------------------

function saveHistory(input, type, risk, status) {

    let history =
        JSON.parse(localStorage.getItem("history")) || [];

    history.unshift({

        date: new Date().toLocaleString(),

        input,

        type,

        risk,

        status

    });

    if (history.length > 10)
        history.pop();

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    loadHistory();

}

function loadHistory() {

    const table =
        document.getElementById("historyTable");

    table.innerHTML = "";

    let history =
        JSON.parse(localStorage.getItem("history")) || [];

    history.forEach(item => {

        table.innerHTML += `

<tr>

<td>${item.date}</td>

<td>${item.input}</td>

<td>${item.type}</td>

<td>${item.risk}</td>

<td>${item.status}</td>

</tr>

`;

    });

}

window.onload = loadHistory;