document.addEventListener("DOMContentLoaded", async () => {
    const foundingyear = 2026;
    let year = new Date.getFullYear();
    let volumeNumber = year - foundingyear
    const container = document.getElementById("archive-container");
    const totalPublications = 12;
    const repopath = "https:/citric-ml.github.io/leofnet";
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const foundingYear = 2026
    // Loop through publications
    for (let g = 1; g <= volumeNumber; g++) {
        const volumeSection = document.createElement("div");
        let title = document.createElement("h1");
        let year = foundingYear + g;
        title.textContent = `Volume No. 1 | ${year}`;
        volumeSection.append(title)
        for (let x = 1; x <= totalPublications; x++) {
            const pubFolder = `/archive/vol${g}/issue${x}`;
            const descPath = `.${pubFolder}/desc.txt`;

            // Create section and internal elements
            const section = document.createElement("div");
            section.className = "publication-section screen";

            const h2 = document.createElement("h2");
            h2.textContent = `Volume 1, Issue No. ${x} | ${months[x-1]}, ${year}`;

            const p = document.createElement("p");
            p.className = "description";
            p.textContent = "Loading description...";

            // will use lines to pull data abt. publication (loading right number of items, item titles)
            let lines = [];
            let numitm = null;
            let pdf="noPDF"
            try {
                const response = await fetch(descPath);
                if (response.ok) {
                    const text = await response.text();
                    lines = text.split(/\r?\n/);
                    p.textContent = lines[0];
                    pdf = lines[1]
                    numitm = parseInt(lines[2], 10);
                } else {
                    p.textContent = "Description unavailable.";
                }
            } catch (error) {
                console.error(`Could not load description for issue No. ${x}:`, error);
                p.textContent = "Error loading description.";
            }

            // Append base section elements first
            section.appendChild(h2);
            section.appendChild(p);
            // Loop to create buttons
            for (let j = 1; j <= numitm; j++) {
                const button = document.createElement("a");
                const itmlink = lines[j+1];
                const fullLink = `.${pubFolder}/${itmlink}`;
                console.log(fullLink)
                console.log(itmlink)
                button.href = `${fullLink}`;
                
                // Use fallback text if lines failed to fetch
                button.textContent = lines[j + 1]
                    .replaceAll('.html', '')
                    .replaceAll('-', '')
                    .replaceAll('_', ' ') || `Article No. ${j}`;
                button.className = "repo-btn";
                button.target = "_blank";

                section.appendChild(button);
                const br = document.createElement("br");
                section.appendChild(br);
            }
            if (pdf === "hasPDF") {
                let pdflink = document.createElement("a");
                pdflink.href = `.${pubFolder}/Leoffen_Monthly_Edition:volume${g}_issue${x}.pdf`;
                pdflink.textContent = "Download PDF of Full Edition";
                console.log(pdflink);
                section.appendChild(pdflink);
            } else {
                section.append(document.createElement("p").textContent="No PDF Available")
            }
            // Finally, append the fully constructed section to the container once
            volumeSection.appendChild(section);
        }
        container.appendChild(volumeSection)
    }
});
