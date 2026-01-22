import { defineEventHandler, readBody, createError } from 'h3'
import { db } from '~~/server/utils/firebase'
import type {UIConfig, ThemeConfig, TokenLimits, ClientTools} from "~~/server/types/firestore.types";

interface ClientDocInput {
    onService: boolean;
    id: string;
    domains: string[];
    prompt: string;
    ui: UIConfig;
    theme: ThemeConfig;
    limits: TokenLimits;
    tools: ClientTools;
}


export default defineEventHandler(async (event) => {
    const body = await readBody<ClientDocInput>(event)

    if (!body || !body.id) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing client ID or body payload',
        })
    }

    const clientId = body.id

    try {
        // 2. Prepare data for Firestore
        // We must convert the ISO string date back to a Firestore compatible format (Date or Timestamp)
        const firestoreData = {
            ...body,
            createdAt: new Date(),
        }

        // 3. Write to Firestore: /clients/{client_id}
        await db.collection('clients').doc(clientId).set(firestoreData)

        return {
            success: true,
            message: `Client ${clientId} created successfully`,
            path: `/clients/${clientId}`
        }

    } catch (error: unknown) {
        console.error('Error creating client:', error)
        throw createError({
            statusCode: 500,
            statusMessage: 'Internal Server Error',
            data: error
        })
    }
})