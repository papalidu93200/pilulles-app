import fetch from "node-fetch";

export async function handler(event, context) {
    try {
        const query = event.queryStringParameters.query;
        const cis = event.queryStringParameters.cis;

        let url = "";

        if (query) {
            url = `https://medicaments-api.giygas.dev/api/medicaments?q=${encodeURIComponent(query)}`;
        }

        if (cis) {
            url = `https://medicaments-api.giygas.dev/api/medicaments/${cis}`;
        }

        const response = await fetch(url);
        const data = await response.text();

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            },
            body: data
        };

    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Erreur proxy", details: error.message })
        };
    }
}
