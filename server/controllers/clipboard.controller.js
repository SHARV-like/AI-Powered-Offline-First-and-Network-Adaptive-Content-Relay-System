import {saveClipboard, getClipboard} from "../services/clipboard.service.js";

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
                passcode : clipboard.passcode,
                createdAt : clipboard.createdAt
            }
        }
    );
}

export const retrieveClipboard = (req, res) => {
    const passcode = req.params.passcode.toUpperCase();

    res.set("Cache-Control", "no-store");

    if (!/^[A-HJ-NP-Z2-9]{8}$/.test(passcode)){
        return res.status(400).json(
            {
                success : false,
                message : "Invalid passcode format"
            }
        );
    }

    const clipboard = getClipboard(passcode);

    console.log(clipboard);

    if (!clipboard){
        return res.status(404).json(
            {
                success : false,
                message : "Clipboard not found"
            }
        );
    }

    return res.status(200).json(
        {
            success : true,
            message : "Clipboard retrieve successfully",
            data : {
                 text : clipboard.text,
                createdAt: clipboard.createdAt
            }
        }
    );
}