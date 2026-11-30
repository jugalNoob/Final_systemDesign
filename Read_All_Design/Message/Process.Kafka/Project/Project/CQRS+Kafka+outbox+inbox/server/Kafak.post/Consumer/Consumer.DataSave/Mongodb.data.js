import { inbox } from "../../../Command/schema/inBox/inBox.js";

export const createInbox = async (eventId) => {

    try {

        const result = await inbox.create({
            eventId
        });

        console.log("✅ INBOX SAVED:");
        console.log(result);

        return true;

    } catch (error) {

        if (error.code === 11000) {

            console.log(
                "♻️ Duplicate event:",
                eventId
            );

            return false;
        }

        console.error(
            "❌ Inbox MongoDB error:",
            error
        );

        throw error;
    }
};