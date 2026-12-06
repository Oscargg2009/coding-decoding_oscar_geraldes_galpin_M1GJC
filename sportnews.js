        async function getNews() {

            const apiKey = "BmILWw_4k9XQ4uwkKwCfxkMzutWKWqpcNLAyBRtsLWTyEsL5";

            const url = "https://api.currentsapi.services/v2/latest-news?category=sport&language=en&page_size=10";

            try {
                const response = await fetch(url, {
                    headers: {
                        "Authorization": "Bearer " + apiKey
                    }
                });

                if (!response.ok) {
                    throw new Error("Erreur API : " + response.status);
                }

                const data = await response.json();

                const newsDiv = document.getElementById("news");
                newsDiv.innerHTML = "";

                data.news.forEach(article => {

                    const articleDiv = document.createElement("div");

                    const title = document.createElement("h3");
                    const link = document.createElement("a");

                    link.href = article.url;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    link.textContent = article.title;

                    title.appendChild(link);

                    const description = document.createElement("p");
                    description.textContent = article.description || "";

                    articleDiv.appendChild(title);
                    articleDiv.appendChild(description);

                    newsDiv.appendChild(articleDiv);
                });

            } catch (error) {
                console.error(error);
                document.getElementById("news").textContent =
                    "Erreur lors du chargement des actualités.";
            }
        }

        window.addEventListener("load", getNews);