import { connectToDB } from '@/utils/database'
import { readFile, writeFile } from 'fs/promises'

export const POST = async (req) => {
    const filePath = './lib/database/listings.json'
    try {
        await connectToDB(),

        console.log('backend') 
        const { price, id, deal, duration, size, image, utilities, watching, favorite, location, } = await req.json()

        const data = await readFile(filePath, 'utf8')
        const listings = JSON.parse(data)
        const index = listings.properties.findIndex(jones => jones.id === id)

        if (index >= 0) {
            listings.properties[index] = {
                id: id,
                price: price,
                deal: deal,
                duration: duration,
                size: size,
                image: image,
                utilities: utilities,
                watching: watching,
                favorite: favorite,
                location: location
            }

            const update = await writeFile(filePath, JSON.stringify(listings, null, 2))
            console.log(update, listings)

            if (update == undefined) {
                return new Response(JSON.stringify({ message: "item updated successfully" }), { status: 200 })
            }
            else {
                return new Response(JSON.stringify({ message: "Error while updating, check server listiings" }), { status: 502 })
            }
        }
        else {
            return new Response(JSON.stringify({ message: "this item does not exist" }), { status: 404 })
        }

    }
    catch (error) {
        console.log('Database Update', error)
        return new Response(JSON.stringify(error), { status: 500 })
    }
}
