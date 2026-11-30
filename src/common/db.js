import { MongoClient, ServerApiVersion } from 'mongodb'

const uri = 'mongodb://dm66516_db_user:EFpAH81FiUjLmnfo@ac-znokxfq-shard-00-00.h1wjz6f.mongodb.net:27017,ac-znokxfq-shard-00-01.h1wjz6f.mongodb.net:27017,ac-znokxfq-shard-00-02.h1wjz6f.mongodb.net:27017/?ssl=true&replicaSet=atlas-w97aef-shard-0&authSource=admin'

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    }
})

export default client