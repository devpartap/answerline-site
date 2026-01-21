import { defineEventHandler, getQuery, createError } from 'h3'
import { db } from '~~/server/utils/firebase'



export default defineEventHandler(async (event) => {
    // 1. Get the client_id from the query string
    // Usage: GET /api/getConf?client_id=my-client-id
    const query = getQuery(event)
    const clientId = query.client_id as string

    // Validate input
    if (!clientId) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing client_id query parameter',
        })
    }

    console.log(`Fetching config for client ${clientId}`)

    try {
        // 2. Fetch the document from Firestore
        // We use a specific projection/selection if possible, but Firestore usually retrieves the whole doc.
        const docSnap = await db.collection('clients').doc(clientId).get()

        if (!docSnap.exists) {
            throw createError({
                statusCode: 404,
                statusMessage: 'Client configuration not found',
            })
        }

        const data = docSnap.data()

        // 3. Return ONLY theme and ui
        // We use optional chaining (?.) just in case the fields are missing in the DB
        const response = {
            theme: data?.theme || {},
            ui: data?.ui || {}
        }

        return response

    } catch (error) {

        console.error('Error fetching config:', error)
        throw createError({
            statusCode: 500,
            statusMessage: 'Internal Server Error',
        })
    }
})