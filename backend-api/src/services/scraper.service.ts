import { getAvitoDataFromApify } from "./apify.service";

/**
 * Traite et nettoie les données des véhicules récupérées depuis le scraper Apify
 * @param datasetId L'identifiant du dataset à traiter
 */
export const processScrapedVehicles = async (datasetId: string): Promise<any[]> => {
    try {
        // 1. Récupération des données brutes depuis le service Apify
        const rawItems = await getAvitoDataFromApify(datasetId);

        // 2. Traitement / Nettoyage des données (Exemple : filtrer les éléments vides ou mal scrapés)
        const cleanedItems = rawItems.filter((item: any) => {
            // On ne garde que les annonces qui ont au moins un titre ou un identifiant
            return item && (item.title || item.id);
        });

        // Vous pouvez ajouter ici des transformations personnalisées si nécessaire :
        // Exemple : mapper les champs, formater les prix, etc.
        const formattedVehicles = cleanedItems.map((item: any) => ({
            id: item.id || null,
            title: item.title || "Sans titre",
            price: item.price || "Sur demande",
            year: item.year || null,
            mileage: item.mileage || null,
            images: item.images || [],
            url: item.url || null,
            scrapedAt: new Date()
        }));

        return formattedVehicles;
    } catch (error: any) {
        console.error("Erreur dans ScraperService:", error.message);
        throw error;
    }
};