async function analyzeWebsite() {

    const url = document.getElementById("url").value;

    if (!url) {
        alert("Please enter a website URL");
        return;
    }

    try {
        document.getElementById("result").innerHTML = "<p>Analyzing website...</p>";

        const response = await fetch("http://localhost:3000/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ url })
        });

        const data = await response.json();

       document.getElementById("result").innerHTML = `
<h3>Website Analysis</h3>
<p><strong>Status:</strong> ${data.status}</p>
<p><strong>Response Time:</strong> ${data.responseTime}</p>
<p><strong>Title:</strong> ${data.title}</p>
<p><strong>Meta Description:</strong> ${data.metaDescription}</p>
<p><strong>H1 Count:</strong> ${data.h1Count}</p>
<p><strong>Images Missing Alt:</strong> ${data.imagesMissingAlt}</p>
<p><strong>Word Count:</strong> ${data.wordCount}</p>
`;

    } catch (error) {

        document.getElementById("result").textContent =
            "Error: " + error.message;

    }
}