import axios from 'axios';

// التوكن ديالك من الأحسن ديرو ف ملف .env
const APIFY_TOKEN = process.env.APIFY_TOKEN || 'YOUR_APIFY_API_TOKEN';

export const getAvitoDataFromApify = async (datasetId: string) => {
    try {
        const url = `https://api.apify.com/v2/datasets/${datasetId}/items?token=${APIFY_TOKEN}`;
        const response = await axios.get(url);
        return response.data;
    } catch (error: any) {
        throw new Error(`خطأ ف جلب الداتا من Apify: ${error.message}`);
    }
};