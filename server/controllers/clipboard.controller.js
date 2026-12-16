import {saveClipboard} from "../services/clipboard.service.js";
import {json} from "express";

export const createClipboard = (req, res) => {
    const {text} = req.body;

    if (typeof text !== "string" || text.trim().length === 0){
        return res.status(400).json(
            {
                success : false,
                message : "Valid clipboard text required"
            }
        );
    }

    if (text.length > 10000){
        return res.status(413).json(
            {
                success : false,
                message : "Clipboard text exceeded the maximum allowed length"
            }
        );
    }

    const clipboard = saveClipboard(text);


    return res.status(201).json(
        {
            success : true,
            message : "Clipboard created successfully",
            data : {
                clipboardId : clipboard.id,
                createdAt : clipboard.createdAt
            }
        }
    );
}