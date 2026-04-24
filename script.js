const input = document.getElementById("urlInput");
const button = document.getElementById("shortenBtn");
const result = document.getElementById("result");


function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

function setupCopyButton(url) {
    const copyBtn = document.getElementById("copyBtn");

    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(url);

                copyBtn.textContent = "Copied!";
                copyBtn.classList.remove("btn-outline-secondary");
                copyBtn.classList.add("btn-success");

                setTimeout(() => {
                    copyBtn.textContent = "Copy";
                    copyBtn.classList.remove("btn-success");
                    copyBtn.classList.add("btn-outline-secondary");
                }, 2000);

            } catch (err) {
                console.error("Copy failed:", err);
            }
        });
    }
}


async function shortenUrl() {
    const url = input.value.trim();

    if (!url) {
        result.innerHTML = `<div class="text-danger">Please enter a URL</div>`;
        return;
    }

    if (!isValidUrl(url)) {
        result.innerHTML = `<div class="text-danger">Please enter a valid URL</div>`;
        return;
    }

    try {
        result.innerHTML = `<div class="text-muted">Shortening...</div>`;

        const response = await fetch("https://cleanuri.com/api/v1/shorten", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({ url })
        });

        const data = await response.json();

        if (data.result_url) {
            result.innerHTML = `
                <div class="alert alert-success d-flex justify-content-between align-items-center">
                    <a href="${data.result_url}" target="_blank">
                        ${data.result_url}
                    </a>

                    <button id="copyBtn" class="btn btn-sm btn-outline-secondary">
                        Copy
                    </button>
                </div>
            `;

            setupCopyButton(data.result_url);

        } else {
            result.innerHTML = `<div class="text-danger">Could not shorten URL</div>`;
        }

    } catch (error) {
        console.error(error);
        result.innerHTML = `<div class="text-danger">Something went wrong</div>`;
    }
}



button.addEventListener("click", shortenUrl);

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        shortenUrl();
    }
});