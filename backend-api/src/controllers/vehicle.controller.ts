import { Request, Response } from "express";
import { getAvitoDataFromApify } from "../services/apify.service";

export const getVehicles = async (req: Request, res: Response) => {
    try {
        // الـ Dashboard غايفط الـ datasetId ف الـ Query (مثلا: ?datasetId=xxxx)
        const { datasetId } = req.query;

        if (!datasetId) {
            return res.status(400).json({
                success: false,
                message: "خاصك تصيفط الـ datasetId ضروري باش نجيبو الداتا",
            });
        }

        // عيط للـ Service باش يجيب الداتا من Apify
        const data = await getAvitoDataFromApify(datasetId as string);

        // رجع الداتا فوراً لـ الـ Dashboard
        res.status(200).json({
            success: true,
            total: data.length,
            data,
        });
        
    } catch (error: any) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};